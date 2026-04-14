import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  CreateMessageInput,
  Message,
  MessageId,
  WorkOrderId,
} from "../types";

export function useMessagesByWorkOrder(workOrderId: WorkOrderId | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Message[]>({
    queryKey: ["messages", workOrderId?.toString()],
    queryFn: async () => {
      if (!actor || workOrderId === null) return [];
      return actor.listMessagesByWorkOrder(workOrderId) as Promise<Message[]>;
    },
    enabled: !!actor && !isFetching && workOrderId !== null,
    refetchInterval: 10000,
  });
}

export function useCreateMessage() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<Message, Error, CreateMessageInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createMessage(input) as Promise<Message>;
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["messages", variables.workOrderId.toString()],
      });
    },
  });
}

export function useDeleteMessage() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, MessageId>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteMessage(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["messages"] });
    },
  });
}
