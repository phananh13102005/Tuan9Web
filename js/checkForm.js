let stt = 1;

// Kiểm tra tên đăng nhập
function kttendn() {
  let ten = document.getElementById('txttendn').value.trim();
  let patten = /^[A-Za-z][A-Za-z0-9!@#$%^&*()_+=-]*$/;
  if (patten.test(ten)) {
    document.getElementById('ertendn').innerHTML = "*";
    return true;
  } else {
    document.getElementById('ertendn').innerHTML = "Tên đăng nhập không hợp lệ!";
    return false;
  }
}

// Kiểm tra mật khẩu
function ktmatkhau() {
  let mk = document.getElementById('txtmk').value;
  let patten = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+=-]).{8,}$/;
  if (patten.test(mk)) {
    document.getElementById('ermk').innerHTML = "*";
    return true;
  } else {
    document.getElementById('ermk').innerHTML = "Mật khẩu phải ≥8 ký tự, có số, chữ hoa, ký tự đặc biệt!";
    return false;
  }
}

// Kiểm tra nhập lại mật khẩu
function ktnhaplaimk() {
  let mk = document.getElementById('txtmk').value;
  let mk2 = document.getElementById('txtmk2').value;
  if (mk === mk2 && mk !== "") {
    document.getElementById('ermk2').innerHTML = "*";
    return true;
  } else {
    document.getElementById('ermk2').innerHTML = "Mật khẩu không trùng khớp!";
    return false;
  }
}

// Kiểm tra họ tên
function ktHoTen() {
  let hoTen = document.getElementById('txtHoTen').value.trim();
  let patten = /^([A-ZÀ-Ỹ][a-zà-ỹ]+)(\s[A-ZÀ-Ỹ][a-zà-ỹ]+)+$/;
  if (patten.test(hoTen)) {
    document.getElementById('erHoTen').innerHTML = "*";
    return true;
  } else {
    document.getElementById('erHoTen').innerHTML = "Họ tên sai định dạng! (Phải viết hoa đầu mỗi từ)";
    return false;
  }
}

// Kiểm tra ngày sinh
function ktngaysinh() {
  let ns = new Date(document.getElementById('datens').value);
  let today = new Date();
  let tuoi = today.getFullYear() - ns.getFullYear();
  if (tuoi >= 16) {
    document.getElementById('erns').innerHTML = "*";
    return true;
  } else {
    document.getElementById('erns').innerHTML = "Phải trên 16 tuổi!";
    return false;
  }
}

// Kiểm tra địa chỉ
function ktDiaChi() {
  let dc = document.getElementById('txtDiaChi').value.trim();
  if (dc !== "") {
    document.getElementById('erDiaChi').innerHTML = "*";
    return true;
  } else {
    document.getElementById('erDiaChi').innerHTML = "Không được để trống!";
    return false;
  }
}

// Kiểm tra điện thoại
function ktDienThoai() {
  let dt = document.getElementById('txtDienThoai').value.trim();
  let patten = /^(09|03|07|06|05|04)\d{8}$/;
  if (patten.test(dt)) {
    document.getElementById('erDienThoai').innerHTML = "*";
    return true;
  } else {
    document.getElementById('erDienThoai').innerHTML = "Số điện thoại không hợp lệ!";
    return false;
  }
}

// Kiểm tra email
function ktEmail() {
  let email = document.getElementById('txtEmail').value.trim();
  let patten = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (patten.test(email)) {
    document.getElementById('erEmail').innerHTML = "*";
    return true;
  } else {
    document.getElementById('erEmail').innerHTML = "Email không hợp lệ!";
    return false;
  }
}

// Xử lý khi bấm Đăng ký
function ketqua() {
  if (
    kttendn() && ktmatkhau() && ktnhaplaimk() &&
    ktHoTen() && ktngaysinh() && ktDiaChi() &&
    ktDienThoai() && ktEmail()
  ) {
    let ten = document.getElementById('txttendn').value;
    let hoTen = document.getElementById('txtHoTen').value;
    let ns = document.getElementById('datens').value;
    let email = document.getElementById('txtEmail').value;
    let gt = document.querySelector('input[name="gioitinh"]:checked')?.value || "";

    let row = `
      <tr>
        <td>${stt++}</td>
        <td>${ten}</td>
        <td>${hoTen}</td>
        <td>${ns}</td>
        <td>${gt}</td>
        <td>${email}</td>
      </tr>`;
    document.querySelector('#tbl tbody').innerHTML += row;

    // Ẩn modal sau khi đăng ký thành công
    const modal = bootstrap.Modal.getInstance(document.getElementById('frmdk'));
    modal.hide();

    document.getElementById('formDK').reset();
  } else {
    alert("Vui lòng nhập đúng thông tin!");
  }
}
