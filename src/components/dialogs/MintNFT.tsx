import {
  CreateMintDto,
  useCreateMint,
} from "@/hooks/useCreateMint";
import { useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog";

function MintForm({
  collectionId,
  refetch
}: {
  collectionId: string;
  refetch: () => void;
}) {

  const { isPending: isLoading, mutate } = useCreateMint();
  const [formData, setFormData] = useState<CreateMintDto>({
    code: "",
    name: "",
    description: "",
    imageFile: null as never,
    collectionId: collectionId,
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof CreateMintDto, string>>
  >({});
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof CreateMintDto, string>> =
      {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    } else if (formData.description.length < 10) {
      newErrors.description = "Description must be at least 10 characters";
    }
    
    if (!formData.code.trim()) {
      newErrors.description = "Description is required";
    } else if (formData.description.length < 4) {
      newErrors.code = "Code must be at least 4 characters";
    }

    if (!formData.imageFile) {
      newErrors.imageFile = "Image file is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        setErrors((prev) => ({
          ...prev,
          imageFile: "Please select a valid image file",
        }));
        return;
      }

      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          imageFile: "File size must be less than 10MB",
        }));
        return;
      }

      setFormData((prev) => ({ ...prev, imageFile: file }));

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);

      // Clear error
      if (errors.imageFile) {
        setErrors((prev) => ({ ...prev, imageFile: undefined }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    mutate([
      formData,
      () => {
        // Reset form on success
        setFormData({
          code: "",
          name: "",
          description: "",
          imageFile: null,
          collectionId: collectionId,
        });
        setImagePreview(null);
        refetch();
      },
    ]);
  };

  const handleInputChange = (
    field: keyof CreateMintDto,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full">
      <div className="w-full">
        <div className="w-full">
          <label
            htmlFor="name"
            className="block text-sm font-medium text-[#bac2de] mb-2"
          >
            NFT Name *
          </label>
          <Input
            id="name"
            type="text"
            placeholder="e.g., Cosmic Cat Supreme"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
            className={`bg-[#313244] border-[#45475a] text-[#cdd6f4] placeholder:text-[#6c7086] ${
              errors.name ? "border-[#f38ba8]" : "focus:border-[#cba6f7]"
            }`}
          />
          {errors.name && (
            <p className="text-[#f38ba8] text-sm mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-[#bac2de] mb-2"
          >
            Description *
          </label>
          <textarea
            id="description"
            placeholder="Describe your unique cat's personality and traits..."
            value={formData.description}
            onChange={(e) => handleInputChange("description", e.target.value)}
            rows={3}
            className={`w-full px-3 py-2 bg-[#313244] border rounded-md text-[#cdd6f4] placeholder:text-[#6c7086] resize-none focus:outline-none focus:ring-2 focus:ring-[#cba6f7]/50 ${
              errors.description
                ? "border-[#f38ba8]"
                : "border-[#45475a] focus:border-[#cba6f7]"
            }`}
          />
          {errors.description && (
            <p className="text-[#f38ba8] text-sm mt-1">{errors.description}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="code"
            className="block text-sm font-medium text-[#bac2de] mb-2"
          >
            Code *
          </label>
          <textarea
            id="code"
            placeholder="Secret Code"
            value={formData.code}
            onChange={(e) => handleInputChange("code", e.target.value)}
            rows={3}
            className={`w-full px-3 py-2 bg-[#313244] border rounded-md text-[#cdd6f4] placeholder:text-[#6c7086] resize-none focus:outline-none focus:ring-2 focus:ring-[#cba6f7]/50 ${
              errors.description
                ? "border-[#f38ba8]"
                : "border-[#45475a] focus:border-[#cba6f7]"
            }`}
          />
          {errors.code && (
            <p className="text-[#f38ba8] text-sm mt-1">{errors.code}</p>
          )}
        </div>

        <label
          htmlFor="imageFile"
          className="block text-sm font-medium text-[#bac2de] mb-2"
        >
          NFT Image *
        </label>
        <div className="space-y-3 flex justify-center max-h-96">
          {imagePreview ? (
            <div className="relative">
              <img
                src={imagePreview || "/placeholder.svg"}
                alt="Preview"
                className="w-full h-full object-cover rounded-lg border border-[#45475a]"
              />
              <button
                type="button"
                onClick={() => {
                  setFormData((prev) => ({ ...prev, imageFile: null }));
                  setImagePreview(null);
                }}
                className="absolute top-2 right-2 w-8 h-8 bg-[#f38ba8] hover:bg-[#f27a9a] text-[#11111b] rounded-full flex items-center justify-center transition-colors"
              >
                ✕
              </button>
            </div>
          ) : (
            <div
              className={`relative border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                errors.imageFile
                  ? "border-[#f38ba8]"
                  : "border-[#45475a] hover:border-[#cba6f7]"
              }`}
            >
              <input
                id="imageFile"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div className="space-y-2">
                <div className="w-12 h-12 mx-auto bg-[#45475a] rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📁</span>
                </div>
                <div>
                  <p className="text-[#cdd6f4] font-medium">
                    {formData.imageFile
                      ? formData.imageFile.name
                      : "Click to upload image"}
                  </p>
                  <p className="text-[#6c7086] text-sm">
                    PNG, JPG, GIF up to 10MB
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
        {errors.imageFile && (
          <p className="text-[#f38ba8] text-sm mt-1">{errors.imageFile}</p>
        )}

        <Button
          id="mint-button"
          type="submit"
          disabled={isLoading}
          className="mt-2 w-full bg-gradient-to-r from-[#cba6f7] to-[#f38ba8] hover:from-[#b4a0e8] hover:to-[#f27a9a] text-[#11111b] font-semibold py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-[#11111b]/30 border-t-[#11111b] rounded-full animate-spin"></div>
              Minting...
            </div>
          ) : (
            `Mint NFT`
          )}
        </Button>
      </div>
    </form>
  );
}

export function MintNFTDialog({
  id,
  refetch,
}: {
  id: string;
  refetch: () => void;
}) {
  return (
    <Dialog modal>
      <DialogTrigger asChild>
        <Button className="mt-2 bg-gradient-to-r from-blue-700 to-purple-700 text-white px-8 py-2 rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300 flex items-center mx-auto space-x-2 cursor-pointer">
          Mint NFT
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-[#1e1e2e] p-0">
        <div className="bg-gradient-to-r from-[#cba6f7]/10 to-[#f38ba8]/10 border border-[#cba6f7]/20 rounded-lg p-6">
          <div>
            <MintForm
              collectionId={id}
              refetch={refetch}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}