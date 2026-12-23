export async function submitFormspree(endpoint: string, data: FormData) {
  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });
  } catch {
    throw new Error("We couldn’t reach the form service. Please check your connection and try again.");
  }
  if (!response.ok)
    throw new Error("The form service couldn’t accept your submission. Please try again.");
}
