import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface FinancialHealth {
    cashflowStabilityScore: bigint;
    riskRating: bigint;
    monthlyRevenue: Array<bigint>;
}
export interface LoanApplication {
    status: Type;
    msmeId: Principal;
    msmeBusinessName?: string;
    creditScore?: bigint;
    lender: string;
    amount: bigint;
}
export interface LoanOffer {
    processingFee: bigint;
    interestRate: number;
    lender: string;
    tenure: bigint;
    amount: bigint;
}
export interface UserProfile {
    id: Principal;
    name: string;
    role: Type__1;
    registered: boolean;
}
export enum Type {
    pending = "pending",
    approved = "approved",
    rejected = "rejected",
    proposed = "proposed"
}
export enum Type__1 {
    msme = "msme",
    lender = "lender"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    applyForLoan(lender: string, amount: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getFinancialHealth(principal: Principal): Promise<FinancialHealth>;
    getLoanApplications(): Promise<Array<LoanApplication>>;
    getLoanOffers(): Promise<Array<LoanOffer>>;
    getUserProfile(principal: Principal): Promise<UserProfile>;
    isCallerAdmin(): Promise<boolean>;
    register(name: string, role: Type__1): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateLoanStatus(msmeId: Principal, status: Type): Promise<void>;
}
