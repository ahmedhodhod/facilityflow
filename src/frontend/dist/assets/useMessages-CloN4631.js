import { c as createLucideIcon, h as useActor, i as useQuery, k as useQueryClient, l as useMutation, m as createActor } from "./index-DLRoGmhg.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);
function useMessagesByWorkOrder(workOrderId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["messages", workOrderId == null ? void 0 : workOrderId.toString()],
    queryFn: async () => {
      if (!actor || workOrderId === null) return [];
      return actor.listMessagesByWorkOrder(workOrderId);
    },
    enabled: !!actor && !isFetching && workOrderId !== null,
    refetchInterval: 1e4
  });
}
function useCreateMessage() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createMessage(input);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["messages", variables.workOrderId.toString()]
      });
    }
  });
}
export {
  Send as S,
  useCreateMessage as a,
  useMessagesByWorkOrder as u
};
