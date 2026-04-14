import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UpdateWorkOrderInput {
    id: WorkOrderId;
    status?: WorkOrderStatus;
    title?: string;
    serviceType?: ServiceType;
    photoUrls?: Array<string>;
    assetId?: AssetId;
    dueDate?: Timestamp;
    description?: string;
    assignedTechnicianId?: Principal;
    category?: ServiceCategory;
    priority?: Priority;
    location?: string;
    completionNotes?: string;
}
export interface UpdateAssetInput {
    id: AssetId;
    name?: string;
    assetCode?: string;
    category?: ServiceCategory;
    location?: string;
}
export type Timestamp = bigint;
export type WorkOrderId = bigint;
export interface WorkOrder {
    id: WorkOrderId;
    status: WorkOrderStatus;
    title: string;
    serviceType: ServiceType;
    photoUrls: Array<string>;
    assetId?: AssetId;
    createdAt: Timestamp;
    dueDate?: Timestamp;
    description: string;
    updatedAt: Timestamp;
    assignedTechnicianId?: Principal;
    category: ServiceCategory;
    priority: Priority;
    location: string;
    completionNotes?: string;
}
export interface ServiceRecord {
    date: Timestamp;
    workOrderId: WorkOrderId;
    technicianId: Principal;
    notes: string;
}
export interface CreateMessageInput {
    content: string;
    workOrderId: WorkOrderId;
}
export interface CreateAssetInput {
    name: string;
    assetCode: string;
    category: ServiceCategory;
    location: string;
}
export type MessageId = bigint;
export interface Asset {
    id: AssetId;
    name: string;
    assetCode: string;
    lastServiceDate?: Timestamp;
    category: ServiceCategory;
    serviceHistory: Array<ServiceRecord>;
    location: string;
}
export interface Message {
    id: MessageId;
    content: string;
    workOrderId: WorkOrderId;
    timestamp: Timestamp;
    senderName: string;
    senderId: Principal;
}
export interface CreateWorkOrderInput {
    title: string;
    serviceType: ServiceType;
    photoUrls: Array<string>;
    assetId?: AssetId;
    dueDate?: Timestamp;
    description: string;
    category: ServiceCategory;
    priority: Priority;
    location: string;
}
export type AssetId = bigint;
export interface UserProfile {
    id: Principal;
    name: string;
    role: UserRole;
    assignedWorkOrderIds: Array<WorkOrderId>;
}
export enum Priority {
    low = "low",
    high = "high",
    urgent = "urgent",
    medium = "medium"
}
export enum ServiceCategory {
    cleaning = "cleaning",
    hvac = "hvac",
    fireSafety = "fireSafety",
    security = "security",
    plumbing = "plumbing",
    grounds = "grounds",
    catering = "catering",
    electrical = "electrical"
}
export enum ServiceType {
    hard = "hard",
    soft = "soft"
}
export enum UserRole {
    supervisor = "supervisor",
    technician = "technician",
    requester = "requester",
    admin = "admin"
}
export enum UserRole__1 {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum WorkOrderStatus {
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed",
    inProgress = "inProgress"
}
export interface backendInterface {
    addServiceRecord(assetId: AssetId, record: ServiceRecord): Promise<Asset | null>;
    assignCallerUserRole(user: Principal, role: UserRole__1): Promise<void>;
    createAsset(input: CreateAssetInput): Promise<Asset>;
    createMessage(input: CreateMessageInput): Promise<Message>;
    createWorkOrder(input: CreateWorkOrderInput): Promise<WorkOrder>;
    deleteAsset(id: AssetId): Promise<boolean>;
    deleteMessage(id: MessageId): Promise<boolean>;
    deleteWorkOrder(id: WorkOrderId): Promise<boolean>;
    getAsset(id: AssetId): Promise<Asset | null>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole__1>;
    getUserProfile(userId: Principal): Promise<UserProfile | null>;
    getWorkOrder(id: WorkOrderId): Promise<WorkOrder | null>;
    isCallerAdmin(): Promise<boolean>;
    listAssets(): Promise<Array<Asset>>;
    listAssetsByCategory(category: ServiceCategory): Promise<Array<Asset>>;
    listAssetsByLocation(location: string): Promise<Array<Asset>>;
    listMessagesByWorkOrder(workOrderId: WorkOrderId): Promise<Array<Message>>;
    listUserProfiles(): Promise<Array<UserProfile>>;
    listWorkOrders(): Promise<Array<WorkOrder>>;
    listWorkOrdersByPriority(priority: Priority): Promise<Array<WorkOrder>>;
    listWorkOrdersByServiceType(serviceType: ServiceType): Promise<Array<WorkOrder>>;
    listWorkOrdersByStatus(status: WorkOrderStatus): Promise<Array<WorkOrder>>;
    listWorkOrdersByTechnician(technicianId: Principal): Promise<Array<WorkOrder>>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateAsset(input: UpdateAssetInput): Promise<Asset | null>;
    updateWorkOrder(input: UpdateWorkOrderInput): Promise<WorkOrder | null>;
}
