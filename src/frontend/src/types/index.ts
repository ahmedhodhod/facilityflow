import type { Principal } from "@icp-sdk/core/principal";
import {
  Priority,
  ServiceCategory,
  ServiceType,
  UserRole,
  WorkOrderStatus,
} from "../backend.d";

export type { Principal };
export { Priority, ServiceCategory, ServiceType, UserRole, WorkOrderStatus };

export type WorkOrderId = bigint;
export type AssetId = bigint;
export type MessageId = bigint;
export type Timestamp = bigint;

export interface WorkOrder {
  id: WorkOrderId;
  title: string;
  description: string;
  serviceType: ServiceType;
  category: ServiceCategory;
  priority: Priority;
  status: WorkOrderStatus;
  assignedTechnicianId?: Principal;
  location: string;
  assetId?: AssetId;
  dueDate?: Timestamp;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  completionNotes?: string;
  photoUrls: string[];
}

export interface Asset {
  id: AssetId;
  name: string;
  assetCode: string;
  location: string;
  category: ServiceCategory;
  lastServiceDate?: Timestamp;
  serviceHistory: ServiceRecord[];
}

export interface ServiceRecord {
  date: Timestamp;
  workOrderId: WorkOrderId;
  technicianId: Principal;
  notes: string;
}

export interface Message {
  id: MessageId;
  workOrderId: WorkOrderId;
  senderId: Principal;
  senderName: string;
  content: string;
  timestamp: Timestamp;
}

export interface UserProfile {
  id: Principal;
  name: string;
  role: UserRole;
  assignedWorkOrderIds: WorkOrderId[];
}

export interface CreateWorkOrderInput {
  title: string;
  description: string;
  serviceType: ServiceType;
  category: ServiceCategory;
  priority: Priority;
  location: string;
  assetId?: AssetId;
  dueDate?: Timestamp;
  photoUrls: string[];
}

export interface UpdateWorkOrderInput {
  id: WorkOrderId;
  status?: WorkOrderStatus;
  title?: string;
  serviceType?: ServiceType;
  category?: ServiceCategory;
  priority?: Priority;
  location?: string;
  assetId?: AssetId;
  dueDate?: Timestamp;
  description?: string;
  assignedTechnicianId?: Principal;
  completionNotes?: string;
  photoUrls?: string[];
}

export interface CreateAssetInput {
  name: string;
  assetCode: string;
  category: ServiceCategory;
  location: string;
}

export interface UpdateAssetInput {
  id: AssetId;
  name?: string;
  assetCode?: string;
  category?: ServiceCategory;
  location?: string;
}

export interface CreateMessageInput {
  workOrderId: WorkOrderId;
  content: string;
}
