import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  CreateWorkOrderInput,
  Priority,
  ServiceType,
  UpdateWorkOrderInput,
  WorkOrder,
  WorkOrderId,
  WorkOrderStatus,
} from "../types";

export function useWorkOrders() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<WorkOrder[]>({
    queryKey: ["workOrders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listWorkOrders() as Promise<WorkOrder[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useWorkOrdersByStatus(status: WorkOrderStatus) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<WorkOrder[]>({
    queryKey: ["workOrders", "status", status],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listWorkOrdersByStatus(status) as Promise<WorkOrder[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useWorkOrdersByPriority(priority: Priority) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<WorkOrder[]>({
    queryKey: ["workOrders", "priority", priority],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listWorkOrdersByPriority(priority) as Promise<WorkOrder[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useWorkOrdersByServiceType(serviceType: ServiceType) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<WorkOrder[]>({
    queryKey: ["workOrders", "serviceType", serviceType],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listWorkOrdersByServiceType(serviceType) as Promise<
        WorkOrder[]
      >;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useWorkOrder(id: WorkOrderId | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<WorkOrder | null>({
    queryKey: ["workOrder", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getWorkOrder(id) as Promise<WorkOrder | null>;
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useCreateWorkOrder() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<WorkOrder, Error, CreateWorkOrderInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createWorkOrder(input) as Promise<WorkOrder>;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workOrders"] });
    },
  });
}

export function useUpdateWorkOrder() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<WorkOrder | null, Error, UpdateWorkOrderInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateWorkOrder(input) as Promise<WorkOrder | null>;
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["workOrders"] });
      queryClient.invalidateQueries({
        queryKey: ["workOrder", variables.id.toString()],
      });
    },
  });
}

export function useDeleteWorkOrder() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, WorkOrderId>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteWorkOrder(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workOrders"] });
    },
  });
}
