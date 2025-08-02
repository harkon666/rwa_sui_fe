import {
  useSuiClientQuery,
  useSuiClientInfiniteQuery,
} from "@mysten/dapp-kit";
import { useMemo } from "react";

// Tipe data untuk output yang lebih bersih
export type BrandCollectionEntry = {
  brandAddress: string;
  collectionId: string;
};

/**
 * Custom hook untuk mengambil semua koleksi merek dari objek Platform.
 * @param platformId ID dari objek Platform yang di-share.
 */
export function useGetAllBrandCollections(platformId: string | null) {
  // === LANGKAH 1: Ambil objek Platform untuk mendapatkan ID dari 'brand_collections' Table ===
  const { data: platformObjectData } = useSuiClientQuery(
    "getObject",
    {
      id: platformId!,
      options: { showContent: true },
    },
    {
      // Hanya jalankan query ini jika platformId tidak null
      enabled: !!platformId, 
    }
  );

  // Ekstrak dan memoize ID tabel agar tidak dihitung ulang setiap render
  const tableId = useMemo(() => {
    if (platformObjectData?.data?.content?.dataType !== "moveObject") {
      return null;
    }
    return platformObjectData.data.content.fields.brand_collections.fields.id.id;
  }, [platformObjectData]);

  // === LANGKAH 2: Ambil semua dynamic fields dari Tabel menggunakan ID yang didapat ===
  const { data, ...rest } = useSuiClientInfiniteQuery(
    "getDynamicFields",
    {
      parentId: tableId!,
    },
    {
      enabled: !!tableId, // Hanya jalankan query ini jika kita sudah mendapatkan tableId
      getNextPageParam: (lastPage) =>
        lastPage.hasNextPage ? lastPage.nextCursor : null,
    }
  );

  // === LANGKAH 3: Proses dan bersihkan data hasil query ===
  const parsedData = useMemo(() => {
    if (!data) return [];

    // Menggabungkan semua halaman hasil paginasi menjadi satu array
    const allItems = data.pages.flatMap((page) => page.data);

    // Mengubah data mentah menjadi format yang lebih rapi
    return allItems.map(
      (item) =>
        ({
          brandAddress: item.name.value,
          collectionId: item.objectId,
        } as BrandCollectionEntry)
    );
  }, [data]);

  // Kembalikan data yang sudah diproses dan sisa properti dari hook (isLoading, isError, fetchNextPage, dll)
  return { data: parsedData, ...rest };
}