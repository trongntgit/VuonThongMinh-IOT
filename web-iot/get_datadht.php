<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "baocao_iot";
$port = 3309;

$conn = new mysqli($servername, $username, $password, $dbname, $port);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$date = $_GET['date'];

$sql = "SELECT ngay, nhietdo, doam FROM dht WHERE DATE(ngay) = '$date'";
$result = $conn->query($sql);

$data = [];
if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        // Lấy dữ liệu ngày, nhiệt độ, độ ẩm từ $row và thêm vào mảng $data
        $data[] = [
            'ngay' => $row['ngay'],
            'nhietdo' => $row['nhietdo'],
            'doam' => $row['doam']
        ];
    }
}

$conn->close();

// Trả về dữ liệu dưới dạng JSON
echo json_encode($data);
?>
