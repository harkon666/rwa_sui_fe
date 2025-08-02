import { Transaction } from "@mysten/sui/transactions";
import { useNetworkVariable } from "../networkConfig";
import {
  useCurrentAccount,
  useSignAndExecuteTransaction,
  useSuiClient,
} from "@mysten/dapp-kit";
import toast from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export type CreateCollectionDto = {
  name: string;
  description: string;
  platformId: string;
};

export function useCreateCollection() {
  const queryClient = useQueryClient();
  const account = useCurrentAccount();
  const packageId = useNetworkVariable("packageId");
  const suiClient = useSuiClient();
  const txQuery = useSignAndExecuteTransaction();

  const query = useMutation({
    onError: (error) => {
      toast.error((error as Error).message, { id: "mint-nft" });
    },
    mutationKey: ["createMintTransaction", account],
    mutationFn: async ([dto, onSucces]: [
      dto: CreateCollectionDto,
      onSucces: () => unknown
    ]) => {
      if (!account) return;

      const tx = new Transaction();

      tx.moveCall({
        target: `${packageId}::rwa::create_collection`,
        arguments: [
          tx.object(dto.platformId),
          tx.pure("string", dto.name),
          tx.pure("string", dto.description),
        ],
      });

      toast.loading("Sending Transaction...", { id: "mint-nft" });
      const { digest } = await txQuery.mutateAsync({ transaction: tx });
      const { effects } = await suiClient.waitForTransaction({
        digest,
        options: {
          showEffects: true,
        },
      });
      onSucces();
      console.log(effects?.created?.[0].reference.objectId);
      toast.success("Create Collection Success", { id: "mint-nft" });
      queryClient.refetchQueries({ queryKey: ["getUserNFT"] });
    },
  });

  return query;
}