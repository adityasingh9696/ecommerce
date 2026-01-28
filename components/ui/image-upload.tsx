'use client'

import { CldUploadWidget } from "next-cloudinary"
import { Button } from "@/components/ui/button"
import { ImagePlus, Trash } from "lucide-react"

interface ImageUploadProps {
    disabled?: boolean
    onChange: (value: string) => void
    onRemove: (value: string) => void
    value: string[]
}

export const ImageUpload = ({
    disabled,
    onChange,
    onRemove,
    value
}: ImageUploadProps) => {
    return (
        <div>
            <div className="mb-4 flex items-center gap-4 flex-wrap">
                {value.map((url) => (
                    <div key={url} className="relative w-[150px] h-[150px] rounded-md overflow-hidden bg-gray-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img className="object-cover w-full h-full" alt="Image" src={url} />
                        <div className="absolute z-10 top-1 right-1">
                            <Button type="button" onClick={() => onRemove(url)} variant="destructive" size="icon" className="h-6 w-6">
                                <Trash className="h-3 w-3" />
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
            <CldUploadWidget
                onSuccess={(result) => {
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    const info = result.info as any;
                    onChange(info.secure_url)
                }}
                uploadPreset="ecommerce_preset"
            >
                {({ open }) => {
                    return (
                        <Button
                            type="button"
                            disabled={disabled}
                            variant="secondary"
                            onClick={() => open()}
                        >
                            <ImagePlus className="h-4 w-4 mr-2" />
                            Upload Image
                        </Button>
                    )
                }}
            </CldUploadWidget>
        </div>
    )
}
