$(document).ready(function () {
  // Toggle from sample cards to generator
  $("#createBtn").on("click", function () {
    $("#sampleCards").css({ opacity: 0, transform: "translateY(-20px)" });
    setTimeout(() => {
      $("#sampleCards").addClass("d-none");
      $("#generatorSection").removeClass("d-none").css({ opacity: 0 });
      setTimeout(() => {
        $("#generatorSection").css({ opacity: 1, transform: "translateY(0)" });
      }, 50);
    }, 600);
  });

  // Generate custom card
  $("#generateBtn").on("click", function () {
    const name = $("#name").val() || "Your Name";
    const title = $("#title").val() || "Your Job Title";
    const phone = $("#phone").val() || "Phone Number";
    const email = $("#email").val() || "Email Address";
    const website = $("#website").val() || "Website";

    $("#previewName").text(name);
    $("#previewTitle").text(title);
    $("#previewPhone").text(phone);
    $("#previewEmail").text(email);
    $("#previewWebsite").text(website);

    // Socials
    let socials = "";
    if ($("#linkedin").val()) socials += `<a href="${$("#linkedin").val()}" target="_blank"><i class="fab fa-linkedin"></i></a>`;
    if ($("#twitter").val()) socials += `<a href="${$("#twitter").val()}" target="_blank"><i class="fab fa-twitter"></i></a>`;
    if ($("#facebook").val()) socials += `<a href="${$("#facebook").val()}" target="_blank"><i class="fab fa-facebook"></i></a>`;
    if ($("#instagram").val()) socials += `<a href="${$("#instagram").val()}" target="_blank"><i class="fab fa-instagram"></i></a>`;
    if ($("#github").val()) socials += `<a href="${$("#github").val()}" target="_blank"><i class="fab fa-github"></i></a>`;
    $("#previewSocials").html(socials);
  });

  // Download card as image
  $("#downloadBtn").on("click", function () {
    const card = document.getElementById("previewCard");
    html2canvas(card, { backgroundColor: null }).then(canvas => {
      const link = document.createElement("a");
      link.download = "business-card.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    });
  });
});

let cropper;

$("#profilePic").on("change", function(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      $("#cropperImage").attr("src", e.target.result);

      const cropperModal = new bootstrap.Modal(document.getElementById("cropperModal"));
      cropperModal.show();

      if (cropper) cropper.destroy();

      cropper = new Cropper(document.getElementById("cropperImage"), {
        aspectRatio: 1,
        viewMode: 1,
        autoCropArea: 1,         // make crop fill most of image
        responsive: true,
        background: false,
        movable: true,
        zoomable: true,
        scalable: true,
        minContainerWidth: 600,  // force modal cropper area to be larger
        minContainerHeight: 500,
        minCanvasWidth: 600,     // make image scale up inside
        minCanvasHeight: 500,
        minCropBoxWidth: 300,
        minCropBoxHeight: 300
      });
    };
    reader.readAsDataURL(file);
  }
});

// When clicking "Set Image"
$("#cropImageBtn").on("click", function() {
  if (cropper) {
    const canvas = cropper.getCroppedCanvas({
      width: 300,
      height: 300,
    });
    const croppedImage = canvas.toDataURL("image/png");
    $("#previewPic").attr("src", croppedImage);

    // Hide modal
    const cropperModalEl = document.getElementById("cropperModal");
    const modalInstance = bootstrap.Modal.getInstance(cropperModalEl);
    modalInstance.hide();

    cropper.destroy();
  }
});

// Reset to default
$("#resetPic").on("click", function () {
  $("#previewPic").attr("src", "images/default-user.png");
  $("#profilePic").val("");
});
