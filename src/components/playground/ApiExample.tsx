"use client";

import { useEffect, useState } from "react";

import Button from "@/components/Button";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";

import { User } from "@/types/user";

export default function ApiExample() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchUsers() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch users.");
      }

      const data: User[] = await response.json();

      setUsers(data);
    } catch {
      setError("Something went wrong while fetching users.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="rounded-xl border border-gray-300 p-6 shadow-md">
      <h2 className="mb-6 text-2xl font-semibold">
        Experiment 4 — API Calling
      </h2>

      {loading ? (
        <LoadingState />
      ) : error ? (
        <ErrorState
          message={error}
          onRetry={fetchUsers}
        />
      ) : users.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2">
            {users.map((user) => (
              <div
                key={user.id}
                className="rounded-lg border p-4"
              >
                <h3 className="font-bold text-blue-600">
                  {user.name}
                </h3>

                <p className="text-gray-600">
                  {user.email}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <Button onClick={fetchUsers}>
              Refresh Data
            </Button>
          </div>
        </>
      )}
    </div>
  );
}