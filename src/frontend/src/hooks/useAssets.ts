import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  Asset,
  AssetId,
  CreateAssetInput,
  ServiceCategory,
  UpdateAssetInput,
} from "../types";

export function useAssets() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Asset[]>({
    queryKey: ["assets"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAssets() as Promise<Asset[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAssetsByCategory(category: ServiceCategory) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Asset[]>({
    queryKey: ["assets", "category", category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAssetsByCategory(category) as Promise<Asset[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAsset(id: AssetId | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Asset | null>({
    queryKey: ["asset", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getAsset(id) as Promise<Asset | null>;
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useCreateAsset() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<Asset, Error, CreateAssetInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createAsset(input) as Promise<Asset>;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["assets"] });
    },
  });
}

export function useUpdateAsset() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<Asset | null, Error, UpdateAssetInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateAsset(input) as Promise<Asset | null>;
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["assets"] });
      queryClient.invalidateQueries({
        queryKey: ["asset", variables.id.toString()],
      });
    },
  });
}

export function useDeleteAsset() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<boolean, Error, AssetId>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteAsset(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["assets"] });
    },
  });
}
