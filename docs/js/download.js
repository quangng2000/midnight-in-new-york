// Direct links to the files of the release; without JavaScript the link to GitHub stays.
const release = "https://github.com/quangng2000/midnight-in-new-york/releases/download/v1.0.0/";
const parts = [1, 2, 3, 4, 5, 6].map((number) => [`Part ${number}`, `Midnight-in-New-York.tar.part0${number}`]);

function fileLink([label, name]) {
  const link = document.createElement("a");
  link.href = release + name;
  link.textContent = label;
  return link;
}

async function copyCommand(event) {
  const button = event.currentTarget;
  try {
    await navigator.clipboard.writeText(document.getElementById("command").textContent);
    button.textContent = "Copied";
  } catch {
    getSelection().selectAllChildren(document.getElementById("command"));
    button.textContent = "Press ⌘C";
  }
  setTimeout(() => { button.textContent = "Copy"; }, 2500);
}

document.getElementById("files").replaceChildren(...[...parts, ["Checksums", "SHA256SUMS.txt"]].map(fileLink));
document.getElementById("copy").addEventListener("click", copyCommand);
