"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export default function Home() {
  const { data: session, status } = useSession();

  return (
    <main
      className={`min-h-screen flex items-center justify-center${
        status === "loading" ? "" : " bg-gray-100 p-6"
      }`}
    >
      {status === "loading" ? (
        "Loading..."
      ) : (
        <div className="bg-white rounded-xl shadow-md p-8 max-w-md w-full text-center">
          <h1 className="text-3xl font-bold mb-4">CS391 OAuth App</h1>

          {!session ? (
            <>
              <p className="mb-6 text-gray-600">
                Sign in with Google to view your basic profile information.
              </p>

              <button
                onClick={() => signIn("google")}
                className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
              >
                Sign in with Google
              </button>
            </>
          ) : (
            <>
              <h2 className="text-xl font-semibold mb-4">Signed in successfully</h2>

              {session.user?.image && (
                <img
                  src={session.user.image}
                  alt="Profile picture"
                  className="w-24 h-24 rounded-full mx-auto mb-4"
                />
              )}

              <p>
                <strong>Name:</strong> {session.user?.name}
              </p>
              <p>
                <strong>Email:</strong> {session.user?.email}
              </p>

              <button
                onClick={() => signOut()}
                className="mt-6 bg-red-600 text-white px-5 py-3 rounded-lg hover:bg-red-700"
              >
                Sign out
              </button>
            </>
          )}
        </div>
      )}
    </main>
  );
}
