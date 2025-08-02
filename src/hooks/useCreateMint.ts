import { Transaction } from "@mysten/sui/transactions";
import { useNetworkVariable } from "../networkConfig";
import {
  useCurrentAccount,
  useSignAndExecuteTransaction,
  useSuiClient,
} from "@mysten/dapp-kit";
import { pinata } from "@/service/pinata";
import toast from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export type CreateMintDto = {
  code: string;
  name: string;
  description: string;
  imageFile: File | null;
  collectionId: string;
};

export function useCreateMint() {
  const queryClient = useQueryClient();
  const account = useCurrentAccount();
  const simpleArtNFT = useNetworkVariable("packageId");
  const suiClient = useSuiClient();
  const txQuery = useSignAndExecuteTransaction();

  const query = useMutation({
    onError: (error) => {
      toast.error((error as Error).message, { id: "mint-nft" });
    },
    mutationKey: ["createMintTransaction", account],
    mutationFn: async ([dto, onSucces]: [
      dto: CreateMintDto,
      onSucces: () => unknown
    ]) => {
      if (!account) return;
      if (!dto.imageFile) return;


      toast.loading("Uploading Image...", { id: "mint-nft" });
      const response = await pinata.upload.public.file(dto.imageFile);
      const link = `https://${import.meta.env.VITE_PINATA_GATEWAY}/ipfs/${
        response.cid
      }`;

      const tx = new Transaction();
      console.log(dto.collectionId)
      tx.moveCall({
        target: `${simpleArtNFT}::rwa::mint_nft`,
        arguments: [
          tx.object(dto.collectionId),
          tx.pure("string", dto.code),
          tx.pure("string", dto.name),
          tx.pure("string", dto.description),
          tx.pure("string", link),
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
      toast.success("Mint Success", { id: "mint-nft" });
      queryClient.refetchQueries({ queryKey: ["getUserNFT"] });
    },
  });

  return query;
}