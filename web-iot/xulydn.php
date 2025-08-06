<?php
$sever = "localhost";
$dbname = "baocao_iot";
$user = "root";
$pass = "";
$port = 3309;
$con = mysqli_connect($sever, $user, $pass, $dbname, $port);
if (!$con) {
    die("Kết nối CSDL thất bại: " . mysqli_connect_error());
}

$ten = $_POST["username"];
$mk = $_POST["password"];

if (!$ten || !$mk) {
    echo "<script>alert('Vui lòng nhập đầy đủ thông tin.'); window.location.href='xulydn.php';</script>";
    exit();
}

$sql = "SELECT * FROM taikhoan WHERE tentk = '$ten' AND mk = '$mk'";
$kq = mysqli_query($con, $sql);

if ($kq) {
    if (mysqli_num_rows($kq) > 0) {
        echo "<script>
            window.location.href = 'index.php';
        </script>";
        exit();
    } else {
        echo "<script>alert('Sai tên đăng nhập hoặc mật khẩu.'); window.location.href='dn.php';</script>";
        
        exit();
    }
} else {
    die("Lỗi truy vấn: " . mysqli_error($con));
}
?>
