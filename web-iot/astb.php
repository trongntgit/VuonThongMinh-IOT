<?php
// Kết nối đến cơ sở dữ liệu
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "baocao_iot";
$port = 3309;

$conn = new mysqli($servername, $username, $password, $dbname, $port);

// Kiểm tra kết nối
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Truy vấn để lấy tổng giá trị của cảm biến và số lần đo theo từng ngày
$sql = "SELECT DATE(ngay) AS ngay, SUM(giatri) AS sum_value, COUNT(*) AS num_readings FROM anhsang GROUP BY DATE(ngay)";
$result = $conn->query($sql);

$data = [];

if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        // Tính giá trị trung bình dựa trên tổng và số lần đo
        $avg_value = $row['sum_value'] / $row['num_readings'];
        $row['avg_value'] = $avg_value;
        $data[] = $row;
    }
}

$conn->close();

// Trả về dữ liệu dưới dạng JSON
header('Content-Type: application/json');
echo json_encode($data);
?>
