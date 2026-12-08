import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import EditApplicationForm from "@/app/dashboard/applications/[id]/edit/EditApplicationForm";

import { getApplicationById } from "@/app/actions/applications";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditApplicationPage({ params }: Props) {
  const { id } = await params;

  const application = await getApplicationById(id);

  if (!application) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-xl font-bold text-green-950">Application not found</h1>
          <Link
            href="/dashboard/applications"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-green-800"
          >
            <ArrowLeft size={17} />
            Back to applications
          </Link>
        </div>
      </main>
    );
  }

  return <EditApplicationForm application={application} />;
}




