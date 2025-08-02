import { useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog";
import { useCreateCollection, CreateCollectionDto } from "@/hooks/useCreateMyCollection";

function MintForm({
  platformId,
}: {
  platformId: string;
}) {
  const { isPending: isLoading, mutate } = useCreateCollection();
  const [formData, setFormData] = useState<CreateCollectionDto>({
    name: "",
    description: "",
    platformId: platformId,
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof CreateCollectionDto, string>>
  >({});

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof CreateCollectionDto, string>> =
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

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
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
          name: "",
          description: "",
          platformId: platformId,
        });
      },
    ]);
  };

  const handleInputChange = (
    field: keyof CreateCollectionDto,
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
            Brand Name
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
            Brand Description
          </label>
          <textarea
            id="description"
            placeholder="Describe your unique brand..."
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

        <Button
          id="mint-button"
          type="submit"
          disabled={isLoading}
          className="mt-2 w-full bg-gradient-to-r from-[#cba6f7] to-[#f38ba8] hover:from-[#b4a0e8] hover:to-[#f27a9a] text-[#11111b] font-semibold py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-[#11111b]/30 border-t-[#11111b] rounded-full animate-spin"></div>
              Creating...
            </div>
          ) : (
            `Create Collection`
          )}
        </Button>
      </div>
    </form>
  );
}

export function CreateCollectionDialog({
  id,
}: {
  id: string;
}) {
  return (
    <Dialog modal>
      <DialogTrigger asChild>
        <Button className="mt-2 bg-gradient-to-r from-blue-700 to-purple-700 text-white px-8 py-2 rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300 flex items-center mx-auto space-x-2 cursor-pointer">
          Create My Own Collection
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-[#1e1e2e] p-0">
        <div className="bg-gradient-to-r from-[#cba6f7]/10 to-[#f38ba8]/10 border border-[#cba6f7]/20 rounded-lg p-6">
          <div>
            <MintForm
              platformId={id}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}