<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "baocao_iot";
$port = 3309;
$sensor_id = isset($_GET['sensor_id']) ? $_GET['sensor_id'] : 1;

$conn = new mysqli($servername, $username, $password, $dbname, $port);

if ($conn->connect_error) {
    die("Kết nối thất bại: " . $conn->connect_error);
}

$sql1 = "SELECT ngay, giatri FROM ph";
$result1 = $conn->query($sql1);

$data1 = array();
if ($result1->num_rows > 0) {
    while ($row = $result1->fetch_assoc()) {
        $row['ngay'] = date(DATE_ISO8601, strtotime($row['ngay']));
        $data1[] = $row;
    }
    error_log("Dữ liệu từ bảng ph: " . json_encode($data1));
} else {
    error_log("Không có dữ liệu từ bảng ph");
}

$sql2 = "SELECT ngay, giatri FROM amdat";
$result2 = $conn->query($sql2);

$data2 = array();
if ($result2->num_rows > 0) {
    while ($row = $result2->fetch_assoc()) {
        $row['ngay'] = date(DATE_ISO8601, strtotime($row['ngay']));
        $data2[] = $row;
    }
    error_log("Dữ liệu từ bảng amdat: " . json_encode($data2));
} else {
    error_log("Không có dữ liệu từ bảng amdat");
}

$conn->close();

$data = [
    'ph' => $data1,
    'amdat' => $data2
];

header('Content-Type: application/json');
echo json_encode($data);
?>
