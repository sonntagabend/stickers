// const blob = new Blob(
//   ["blob:https://web.telegram.org/fc93a8b6-5ec5-4e48-893e-9459b2c1fd47"],
//   { type: "image/jpeg" }
// );

// const file = new File([blob], "image", { type: blob.type });

// let readFile = (input) => {
//   const fr = new FileReader();
//   fr.readAsDataURL(input);
//   fr.addEventListener("load", () => {
//     const res = fr.result;
//     console.log(res);
//   });
// };

// readFile(file);

const downloadSticker = () => {
  const a = $0;
  const link = a.src;
  const element = document.createElement("a");
  element.href = link;
  element.download = "image";
  element.click();
};

stickers = document.querySelectorAll(".StickerButton");

stickers = Array.from(stickers);

stickers.forEach((sticker) => {
  const button = document.createElement("button");
  button.innerText = "Скачать";
  button.classList.add("download-btn");
  sticker.style.pointerEvents = "none";
  sticker.style.position = "relative";
  button.style.position = "absolute";
  button.style.bottom = "10px";
  button.style.right = "10px";
  button.style.zIndex = "100";
  sticker.appendChild(button);
  button.addEventListener("click", () => {
    console.log("qwe");
  });
});
