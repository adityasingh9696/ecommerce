import { getSettings } from "@/actions/settings";
import { SettingsForm } from "@/components/admin/settings-form";

export default async function SettingsPage() {
    const settings = await getSettings();

    return (
        <div className="flex-col">
            <div className="flex-1 space-y-4 pt-6">
                <SettingsForm initialData={settings} />
            </div>
        </div>
    );
}
