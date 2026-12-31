import type { Metadata } from "next";
import { currentUser } from "@clerk/nextjs/server";
import { ClerkProvider, SignInButton, SignOutButton } from "@clerk/nextjs";
import { UploadForm } from "@/src/components/admin/form";
import { primaryButton, textLink } from "@/src/components/commons/link-styles";
import { PageHeader } from "@/src/components/commons/page-header";
import { clerkId } from "@/src/lib/env";

export const metadata: Metadata = { title: "Admin" };

export default async function AdminPage() {
  const user = await currentUser();
  const isOwner = !!user && user.id === clerkId;
  const description = isOwner
    ? "Add a photo to the Photos page."
    : user
      ? "This account can't add photos. Sign out, then sign in with the right one."
      : "Sign in to add photos.";

  return (
    <ClerkProvider>
      <main lang="en" className="flex flex-col pb-[clamp(88px,17vh,176px)]">
        <PageHeader
          title="Admin"
          description={description}
        >
          {user ? (
            <SignOutButton redirectUrl="/admin">
              <button type="button" className={`${textLink} self-start`}>
                Sign Out
              </button>
            </SignOutButton>
          ) : (
            <SignInButton mode="modal">
              <button type="button" className={`${primaryButton} self-start`}>
                Sign In
              </button>
            </SignInButton>
          )}
        </PageHeader>
        {isOwner && <UploadForm />}
      </main>
    </ClerkProvider>
  );
}
