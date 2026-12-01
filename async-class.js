
function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function getStudent(id) {
  await wait(5000);

  if (id !== 101) {
    throw new Error("Student not found");
  }

  return "cool";
}

async function showStudent(id) {
  console.log("Looking up student...");

  try {
    const name = await getStudent(id);
    console.log("Student:", name);
  } catch (error) {
    console.log("Lookup failed:", error.message);
  }
}

showStudent(101);