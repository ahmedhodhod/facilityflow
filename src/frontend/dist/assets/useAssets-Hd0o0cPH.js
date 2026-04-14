import { h as useActor, i as useQuery, k as useQueryClient, l as useMutation, m as createActor } from "./index-DLRoGmhg.js";
function useAssets() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["assets"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAssets();
    },
    enabled: !!actor && !isFetching
  });
}
function useAsset(id) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["asset", id == null ? void 0 : id.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getAsset(id);
    },
    enabled: !!actor && !isFetching && id !== null
  });
}
function useCreateAsset() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createAsset(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["assets"] });
    }
  });
}
export {
  useCreateAsset as a,
  useAsset as b,
  useAssets as u
};
