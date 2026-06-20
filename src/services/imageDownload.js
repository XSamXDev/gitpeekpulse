import { toPng } from "html-to-image";

 const handleDownload = (element) => {
    if (element === null) return;

    toPng(element)
      .then((dataUrl) => {
        const link = document.createElement("a");
        link.download = "ProfileCard.png";
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        alert("Error generating image:", err);
      });
  };

  export default handleDownload