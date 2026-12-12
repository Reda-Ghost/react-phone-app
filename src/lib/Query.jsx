import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

async function getUser(userInput) {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users/" + userInput,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }

  return response.json();
}

async function addTodo(todo) {
  const response = await fetch(`https://jsonplaceholder.typicode.com/todos/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(todo),
  });

  if (!response.ok) {
    throw new Error("Failed to add todo");
  }

  return response.json();
}

async function getTodos() {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos");

  if (!response.ok) {
    throw new Error("Failed to fetch todos");
  }

  return response.json();
}

function Query() {
  const [inputValue, setInputValue] = useState(null);
  const [submittedId, setSubmittedId] = useState(null);
  const [validationError, setValidationError] = useState("");

  const queryClient = useQueryClient();

  // USER QUERY
  const {
    data: user,
    isLoading: isUserLoading,
    isError: isUserError,
    error: userError,
  } = useQuery({
    queryKey: ["users", submittedId],
    queryFn: () => getUser(submittedId),
    staleTime: 2 * 60000,
    gcTime: 5 * 60000,
    enabled: submittedId !== null,
  });

  // TODO QUERY
  const {
    data: todos,
    isLoading: isTodosLoading,
    isError: isTodosError,
    error: todosError,
  } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  // ADDING TODO WITH USE MUTATION
  const mutation = useMutation({
    mutationFn: addTodo,

    // Invalidate the Todos query after a successful mutation.
    // This marks the cached data as stale and triggers a refetch
    // when the query is active.
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["todos"],
      });
    },

    onError: (error) => {
      console.error(error.message);
    },
  });

  // CHECKING THE USER INPUT NUMBER IS VALID TO SEND IT TO THE DATABASE
  function isValid(value) {
    if (
      value === "" ||
      value === null ||
      value === undefined ||
      String(value).trim() === ""
    ) {
      setValidationError("User ID cannot be empty.");

      return false;
    }

    const numericValue = Number(value);
    if (Number.isNaN(numericValue) || numericValue <= 0 || numericValue > 10) {
      setValidationError("Please enter a valid positive number from 1 to 10.");
      return false;
    }

    return true;
  }

  function handleSubmit(event) {
    event.preventDefault();
    setValidationError(""); // Clear previous errors

    if (isValid(inputValue)) {
      setSubmittedId(Number(inputValue));
    }
  }

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-lg-6">
          <h2 className="fw-semibold">Todos</h2>

          <button
            className="btn btn-secondary"
            disabled={mutation.isPending}
            onClick={() => {
              mutation.mutate({
                completed: true,
                title: "Laredj Mohammed Rida",
              });
            }}
          >
            {mutation.isPending ? "Adding..." : "Add Todo"}
          </button>

          {mutation.isError && (
            <p className="text-danger">{mutation.error.message}</p>
          )}

          <h3 className="fw-semibold mt-5">All todos</h3>

          <div>
            {isTodosLoading && <p>Loading Todos...</p>}

            {isTodosError && (
              <p className="text-danger">{todosError.message}</p>
            )}
            {todos?.map((todo) => (
              <div
                className="border p-4 w-100 mb-3"
                key={todo.id}
              >
                <h3>{todo.title}</h3>

                <span
                  className={todo.completed ? "text-success" : "text-danger"}
                >
                  {todo.completed ? "DONE" : "NOT COMPLETED"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="col-lg-6">
          <h2 className="fw-semibold">Users</h2>
          <div>
            {isUserLoading && (
              <p className=" text-warning fw-semibold">
                Fetching User in progress
              </p>
            )}

            <form
              onSubmit={handleSubmit}
              className="form"
            >
              <label
                htmlFor="user"
                className="form-label mb-0"
              >
                User Id
              </label>
              <input
                type="number"
                id="user"
                className="form-control"
                onChange={(event) => setInputValue(event.target.value)}
                // max={10}
                // min={1}
              />
              <button
                type="submit"
                className="btn btn-primary mt-1 d-block ms-auto"
              >
                Submit
              </button>
            </form>

            {/* Local UI validation errors */}
            {validationError && (
              <p className="text-danger fw-semibold">{validationError}</p>
            )}

            {/* Network API errors */}
            {isUserError && (
              <p className="text-danger fw-semibold">
                Error: {userError.message}
              </p>
            )}

            {/* {isPending && submittedId !== null && (
        <p className="text-info fw-semibold">Loading...</p>
      )} */}

            <div className="mt-5">
              {user && <h2 className="fw-semibold">Fetched User</h2>}
              {user && (
                <div
                  key={user?.id}
                  className="p-4 shadow rounded"
                >
                  <h4>{user?.name}</h4>
                  <p>{user?.email}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Query;
