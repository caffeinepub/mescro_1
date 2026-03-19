import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  module CreditLabel {
    public type Type = {
      #poor;
      #fair;
      #good;
      #excellent;
    };

    public func toText(creditLabel : Type) : Text {
      switch (creditLabel) {
        case (#poor) { "Poor" };
        case (#fair) { "Fair" };
        case (#good) { "Good" };
        case (#excellent) { "Excellent" };
      };
    };
  };

  module UserRole {
    public type Type = {
      #msme;
      #lender;
    };
  };

  module LoanStatus {
    public type Type = {
      #pending;
      #approved;
      #rejected;
      #proposed;
    };
  };

  module FinancialHealth {
    public func compare(financial1 : FinancialHealth, financial2 : FinancialHealth) : Order.Order {
      Nat.compare(financial1.cashflowStabilityScore, financial2.cashflowStabilityScore);
    };
  };

  module CreditScore {
    public func compare(credit1 : CreditScore, credit2 : CreditScore) : Order.Order {
      Nat.compare(credit1.score, credit2.score);
    };
  };

  module LoanOffer {
    public func compareByAmount(offer1 : LoanOffer, offer2 : LoanOffer) : Order.Order {
      Nat.compare(offer1.amount, offer2.amount);
    };
  };

  public type LoanApplicationStatus = {
    #pending;
    #approved;
    #rejected;
    #proposed;
  };

  public type UserProfile = {
    id : Principal;
    name : Text;
    role : UserRole.Type;
    registered : Bool;
  };

  public type FinancialHealth = {
    monthlyRevenue : [Nat];
    cashflowStabilityScore : Nat;
    riskRating : Nat;
  };

  public type CreditScore = {
    score : Nat;
    creditLabel : CreditLabel.Type;
    eligibleAmount : Nat;
    recommendedTenure : Nat;
  };

  public type LoanOffer = {
    lender : Text;
    amount : Nat;
    interestRate : Float;
    tenure : Nat;
    processingFee : Nat;
  };

  public type LoanApplication = {
    msmeId : Principal;
    msmeBusinessName : ?Text;
    lender : Text;
    amount : Nat;
    status : LoanStatus.Type;
    creditScore : ?Nat;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let financialHealthData = Map.empty<Principal, FinancialHealth>();
  let creditScores = Map.empty<Principal, CreditScore>();
  let loanApplications = Map.empty<Principal, LoanApplication>();

  let loanOffers = [
    {
      lender = "HDFC Bank";
      amount = 150_000;
      interestRate = 9.0;
      tenure = 24;
      processingFee = 3500;
    },
    {
      lender = "ICICI Bank";
      amount = 180_000;
      interestRate = 8.5;
      tenure = 36;
      processingFee = 4000;
    },
    {
      lender = "YES Bank";
      amount = 210_000;
      interestRate = 7.8;
      tenure = 24;
      processingFee = 4300;
    },
    {
      lender = "STATE BANK";
      amount = 120_000;
      interestRate = 10.0;
      tenure = 12;
      processingFee = 2800;
    },
  ];

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Registration - open to all (guests can register)
  public shared ({ caller }) func register(name : Text, role : UserRole.Type) : async () {
    if (userProfiles.containsKey(caller)) {
      Runtime.trap("User already registered");
    };

    let profile : UserProfile = {
      id = caller;
      name;
      role;
      registered = true;
    };

    userProfiles.add(caller, profile);
  };

  // Get caller's own profile - requires user authentication
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  // Save caller's own profile - requires user authentication
  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Get any user's profile - only caller's own or admin
  public query ({ caller }) func getUserProfile(principal : Principal) : async UserProfile {
    if (caller != principal and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    switch (userProfiles.get(principal)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?profile) { profile };
    };
  };

  // Get loan offers - requires user authentication (MSMEs need to see offers)
  public query ({ caller }) func getLoanOffers() : async [LoanOffer] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view loan offers");
    };
    loanOffers.sort(LoanOffer.compareByAmount);
  };

  // Apply for loan - requires user authentication and MSME role
  public shared ({ caller }) func applyForLoan(lender : Text, amount : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can apply for loans");
    };

    switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?profile) {
        if (profile.role != #msme) {
          Runtime.trap("Only MSMEs can apply for loans");
        };

        let application : LoanApplication = {
          msmeId = caller;
          msmeBusinessName = ?profile.name;
          lender;
          amount;
          status = #pending;
          creditScore = null;
        };

        loanApplications.add(caller, application);
      };
    };
  };

  // Get loan applications - requires user authentication with role-based filtering
  public query ({ caller }) func getLoanApplications() : async [LoanApplication] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view loan applications");
    };

    switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?profile) {
        if (profile.role == #lender) {
          // Lenders see all applications
          return loanApplications.values().toArray();
        } else {
          // MSMEs see only their own applications
          let filteredApps = loanApplications.values().toArray().filter(
            func(app) { app.msmeId == caller }
          );
          return filteredApps;
        };
      };
    };
  };

  // Update loan status - requires user authentication and lender role
  public shared ({ caller }) func updateLoanStatus(msmeId : Principal, status : LoanStatus.Type) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update loan status");
    };

    switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?profile) {
        if (profile.role != #lender) {
          Runtime.trap("Only lenders can update loan status");
        };

        switch (loanApplications.get(msmeId)) {
          case (null) { Runtime.trap("Loan application does not exist") };
          case (?application) {
            let updatedApplication = {
              msmeId = application.msmeId;
              msmeBusinessName = application.msmeBusinessName;
              lender = application.lender;
              amount = application.amount;
              status;
              creditScore = application.creditScore;
            };
            loanApplications.add(msmeId, updatedApplication);
          };
        };
      };
    };
  };

  // Get financial health - requires user authentication, owner or lender can view
  public query ({ caller }) func getFinancialHealth(principal : Principal) : async FinancialHealth {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view financial health data");
    };

    // Owner can view their own data
    if (caller == principal) {
      switch (financialHealthData.get(principal)) {
        case (null) { Runtime.trap("Financial health data does not exist") };
        case (?health) { return health };
      };
    };

    // Lenders can view MSME financial health data
    switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?callerProfile) {
        if (callerProfile.role == #lender) {
          switch (financialHealthData.get(principal)) {
            case (null) { Runtime.trap("Financial health data does not exist") };
            case (?health) { return health };
          };
        } else {
          Runtime.trap("Unauthorized: Only the owner or lenders can view financial health data");
        };
      };
    };
  };
};
