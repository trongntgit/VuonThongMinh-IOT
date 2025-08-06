<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link href='https://unpkg.com/boxicons@2.0.9/css/boxicons.min.css' rel='stylesheet'>
	<script src="https://cdnjs.cloudflare.com/ajax/libs/paho-mqtt/1.0.1/mqttws31.min.js" type="text/javascript"></script>
    <script src="https://code.jquery.com/jquery-3.6.1.min.js" type="text/javascript"></script>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/chartjs-plugin-datalabels"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/moment.js/2.29.1/moment.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/chartjs-adapter-moment"></script>
    <script type="text/javascript"
        src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js">
    </script>
    <script type="text/javascript">
    (function(){
        emailjs.init({
            publicKey: "JY9-4m0lSsVL99RgI",
        });
    })();
    </script>

    <link rel="stylesheet" href="style.css">
    <title>AdminHub</title>
    
</head>
<body>
    <!-- SIDEBAR -->
    <section id="sidebar">
        <a href="#" class="brand">
            <i class='bx bxs-smile'></i>
            <span class="text">VuonSmart</span>
        </a>
        <ul class="side-menu top">
            <li class="active">
                <a href="#sensor-value" name="sensor-value">
                    <i class='bx icon'><img src="./img/motion-sensor.png" alt=""></i>
                    <span class="text">Giá trị cảm biến</span>
                </a>
            </li>
            <li>
                <a href="#control" name="control">
                    <i class='bx icon'><img src="./img/dial-med.svg" alt=""></i>
                    <span class="text">Điều khiển</span>
                </a>
            </li>
            <li>
                <a href="#thongke" name="thongke">
                    <i class='bx icon'><img src="./img/statistics.png" alt=""></i>
                    <span class="text">Thống kê</span>
                </a>
            </li>
            <li>
                <a href="#chat" name="chat">
                    <i class='bx bxs-message-dots'></i>
                    <span class="text">Message</span>
                </a>
            </li>
            <!-- <li>
                <a href="#">
                    <i class='bx bxs-group'></i>
                    <span class="text">Team</span>
                </a>
            </li> -->
            <li>
                <a href="#setting" name="setting">
                    <i class='bx bxs-cog'></i>
                    <span class="text">Settings</span>
                </a>
            </li>
        </ul>
        <ul class="side-menu">
            <li>
                <a href="#" class="logout" id="logout">
                    <i class='bx bxs-log-out-circle'></i>
                    <span class="text">Logout</span>
                </a>
            </li>
        </ul>
    </section>
    <!-- SIDEBAR -->

    <!-- CONTENT -->
    <section id="content">
        <!-- NAVBAR -->
        <nav>
            <i class='bx bx-menu'></i>
            <form action="#">
                <div class="form-input">
                    <input type="search" placeholder="Search...">
                    <button type="submit" class="search-btn"><i class='bx bx-search'></i></button>
                </div>
            </form>
            <input type="checkbox" id="switch-mode" hidden>
            <label for="switch-mode" class="switch-mode"></label>
        </nav>
        <!-- NAVBAR -->

        <!-- MAIN -->
        <main>
            <div class="head-title">
                <div class="left"></div>
            </div>

            <div class="noidung">
                <div id="sensor-value" class="sensor-value con">
                    <ul class="box-info">
                        <li>
                            <i class='bx icon2'><img src="./img/humidity.png" alt=""></i>
                            <span class="text">
                                <h3>Độ ẩm</h3>
                                <p id="doam">--%</p>
                            </span>
                        </li>
                        <li>
                            <i class='bx icon2'><img src="./img/motion-sensor (1).png" alt=""></i>
                            <span class="text">
                                <h3>Ánh sáng</h3>
                                <p id="as">--%</p>
                            </span>
                        </li>
                        <li>
                            <i class='bx icon2'><img src="./img/hot.png" alt=""></i>
                            <span class="text">
                                <h3>Nhiệt độ</h3>
                                <p id="nhiet">--°C</p>
                            </span>
                        </li>
                    </ul>

                    <ul class="box-info">
                        <li>
                            <i class='bx icon2'><img src="./img/sea-level.png" alt=""></i>
                            <span class="text">
                                <h3>Nước</h3>
                                <p id="nuoc">--%</p>
                            </span>
                        </li>
                        <li>
                            <i class='bx icon2'><img src="./img/meter.png" alt=""></i>
                            <span class="text">
                                <h3>Độ ẩm đất</h3>
                                <p id="amdat">--%</p>
                            </span>
                        </li>
                        <li>
                            <i class='bx icon2'><img src="./img/ph.png" alt=""></i>
                            <span class="text">
                                <h3>PH</h3>
                                <p id="ph">--pid</p>
                            </span>
                        </li>
                    </ul> 
                    
                    <ul class="box-info">
                        <li>
                            <i class='bx icon2 mua'><img id="weather-icon" src="./img/sun.png" alt=""></i>
                            <span class="text">
                                <h3>Thời tiết</h3>
                                <p id="mua">--</p>
                            </span>
                        </li>
                    </ul>  
                </div>

                <div id="control" class="control con">
                    <ul class="box-info">
                        <li>
                            <i class='bx icon2'><img src="./img/light-bulb.png" alt=""></i>
                            <span class="text">
                                <h3>Đèn</h3>
                                <p id="led">--</p>
                            </span>
                        </li>
                        <li>
                            <i class='bx icon2'><img src="./img/water-pump.png" alt=""></i>
                            <span class="text">
                                <h3>Máy bơm</h3>
                                <p id="tt_mb">--</p>
                            </span>
                        </li>
                        <li>
                            <i class='bx icon2'><img src="./img/sprinklers.png" alt=""></i>
                            <span class="text">
                                <h3>Máy tưới</h3>
                                <p id="tt_mt">--</p>
                            </span>
                        </li>
                        <li>
                            <i class='bx icon2'><img src="./img/plant.png" alt=""></i>
                            <span class="text">
                                <h3>Màn che</h3>
                                <p id="tt_mc">--</p>
                            </span>
                        </li>
                    </ul>
                    
                    <ul class="box-info">
                        <li class="bat">
                            <label class="switch">
                                <input type="checkbox" id="den">
                                <div class="slider">
                                  <span>On</span>
                                  <span>Off</span>
                                </div>
                              </label>
                           
                        </li>
                        <li>
                            <label class="switch">
                                <input type="checkbox" id="maybom">
                                <div class="slider">
                                  <span>On</span>
                                  <span>Off</span>
                                </div>
                              </label>
                        </li>
                        <li>
                            <label class="switch">
                                <input type="checkbox" id ="maytuoi">
                                <div class="slider">
                                  <span>On</span>
                                  <span>Off</span>
                                </div>
                              </label>
                        </li>
                        <li>
                            <label class="switch">
                                <input type="checkbox" id="manche">
                                <div class="slider">
                                  <span>On</span>
                                  <span>Off</span>
                                </div>
                              </label>
                        </li>
                    </ul>
                  
                </div>
                
             <div class="thongke con" id="thongke" >
                <h1>THỐNG KÊ GIÁ TRỊ CẢM BIẾN</h1>
                <ul class="box-info" >
                    <li >
                        <div class="nhietdo" style="width: 800px; height: 600px;" >
                            <!-- Thêm dropdown select vào phần thống kê -->
                            <select id="selectDate-nhiet" class="luachon" >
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

                                // Truy vấn để lấy danh sách các ngày có sẵn
                                $sql = "SELECT DISTINCT DATE(ngay) AS ngay FROM dht";
                                $result = $conn->query($sql);

                                if ($result->num_rows > 0) {
                                    while ($row = $result->fetch_assoc()) {
                                        // Tạo thẻ option cho mỗi ngày và đưa vào dropdown select
                                        echo "<option value='" . $row['ngay'] . "'>" . $row['ngay'] . "</option>";
                                    }
                                }

                                $conn->close();
                                ?>
                                <option value="">2024-06-18</option>
                            </select>
                            <div class="bd-nhiet">
                                <canvas id="sensorChart-nhiet" style="width: 500px; max-height: 400px;"></canvas>
                            </div>
                            <h1>THỐNG KÊ NHIỆT ĐỘ THEO NGÀY</h1>
                        </div>
                       
                    </li>
                    <li>
                       <div class="nhietdo" style="width: 800px; height: 600px;">
                       <div class="bd-nhiet">
                                <canvas id="sensorChart-nhieTB" style="width: 500px; max-height: 400px;"></canvas>
                        </div>
                       </div>
                    </li>
                </ul>


                <ul class="box-info">
                    <li>
                    <div class="doam" style="width: 800px; height: 600px;">
                           <!-- Thêm dropdown select vào phần thống kê -->
                           <select id="selectDate-doam" class="luachon">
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

                            // Truy vấn để lấy danh sách các ngày có sẵn
                            $sql = "SELECT DISTINCT DATE(ngay) AS ngay FROM dht";
                            $result = $conn->query($sql);

                            if ($result->num_rows > 0) {
                                while ($row = $result->fetch_assoc()) {
                                    // Tạo thẻ option cho mỗi ngày và đưa vào dropdown select
                                    echo "<option value='" . $row['ngay'] . "'>" . $row['ngay'] . "</option>";
                                }
                            }

                            $conn->close();
                            ?>
                            <option value="">2024-06-18</option>
                        </select>
                    <div class="bd-doam">
                        <canvas id="sensorChart-doam" style="max-width: 800px; max-height: 600px;"></canvas>
                    </div>
                    <h1>THỐNG KÊ ĐỘ ẨM THEO NGÀY</h1>
                </div>
                    </li>
                    <li>
                    <div class="doam" style="width: 800px; height: 600px;">
                       <div class="bd-doamTB">
                                <canvas id="sensorChart-doamTB" style="width: 500px; max-height: 400px;"></canvas>
                        </div>
                       
                       </div>
                    </li>
                </ul>

                <ul class="box-info">
                    <li>
                    <div class="ph" style="width: 800px; height: 600px;">
                           <!-- Thêm dropdown select vào phần thống kê -->
                           <select id="selectDate-ph" class="luachon">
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

                            // Truy vấn để lấy danh sách các ngày có sẵn
                            $sql = "SELECT DISTINCT DATE(ngay) AS ngay FROM ph";
                            $result = $conn->query($sql);

                            if ($result->num_rows > 0) {
                                while ($row = $result->fetch_assoc()) {
                                    // Tạo thẻ option cho mỗi ngày và đưa vào dropdown select
                                    echo "<option value='" . $row['ngay'] . "'>" . $row['ngay'] . "</option>";
                                }
                            }

                            $conn->close();
                            ?>
                        </select>
                    <div class="bd-ph">
                        <canvas id="sensorChart-ph" style="max-width: 800px; max-height: 600px;"></canvas>
                        
                    </div>
                    <h1>THỐNG KÊ PH THEO NGÀY</h1>

                </div>
                    </li>
                    <li>
                    <div class="ph" style="width: 800px; height: 600px;">
                       <div class="bd-phTB">
                                <canvas id="sensorChart-phTB" style="width: 500px; max-height: 400px;"></canvas>
                        </div>

                       </div>

                    </li>
                </ul>


                <ul class="box-info">
                    <li>
                    <div class="AS" style="width: 800px; height: 600px;">
                           <!-- Thêm dropdown select vào phần thống kê -->
                           <select id="selectDate-AS" class="luachon">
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

                            // Truy vấn để lấy danh sách các ngày có sẵn
                            $sql = "SELECT DISTINCT DATE(ngay) AS ngay FROM anhsang";
                            $result = $conn->query($sql);

                            if ($result->num_rows > 0) {
                                while ($row = $result->fetch_assoc()) {
                                    // Tạo thẻ option cho mỗi ngày và đưa vào dropdown select
                                    echo "<option value='" . $row['ngay'] . "'>" . $row['ngay'] . "</option>";
                                }
                            }

                            $conn->close();
                            ?>
                              <option value="">2024-06-18</option>
                        </select>
                    <div class="bd-AS">
                        <canvas id="sensorChart-AS" style="max-width: 800px; max-height: 600px;"></canvas>
                        
                    </div>
                    <h1>THỐNG KÊ ÁNH SÁNG THEO NGÀY</h1>

                </div>
                    </li>
                    <li>
                    <div class="AS" style="width: 800px; height: 600px;">
                       <div class="bd-ASTB">
                                <canvas id="sensorChart-ASTB" style="width: 500px; max-height: 400px;"></canvas>
                        </div>
                       </div>

                    </li>
                </ul>
                



            </div>

                

               

               <!-- Chatbox section -->
              
            <div class="con" id="chat">
                    <div class="chat-box large">
                        <div class="chat-header">
                            <h3>Chat với VuonSmart</h3>
                        </div>
                        <div class="chat-content" id="chat-content">
                            <!-- Messages will be dynamically added here -->
                        </div>
                        <div class="chat-input">
                            <input type="text" id="chat-message" placeholder="Nhập tin nhắn...">
                            <button id="send-btn"><i class='bx bxs-send'></i>Gửi</button>
                            <button id="start-button">Bắt đầu nhận diện giọng nói</button>
                        </div>
                        <!-- <div id="status"></div> -->
                    </div>
                </div>

            </div>

            <div class="setting con" id="setting">
            <h1>CÀI ĐẶT NÈ</h1>
            <ul class="box-info">
                <li>
                    <div class="slider-container">
                        <div class="slider-label">Thiết lập mức cảnh báo pH tối đa: <span id="phValue1">7</span> aicd</div>
                        <input type="range" id="phRange1" min="0" max="14" value="7" oninput="updateValues()"> <br>
                        <div class="slider-label">Thiết lập mức cảnh báo pH tối thiểu: <span id="phValue2">5</span> aicd</div>
                        <input type="range" id="phRange2" min="0" max="14" value="5" oninput="updateValues()">
                    </div>
                </li>
                <li>
                    <div class="slider-container">
                        <div class="slider-label">Thiết lập mức tự động bơm nước: <span id="pumpValue">50</span> % </div>
                        <input type="range" id="pumpRange" min="0" max="100" value="50" oninput="updateValues()">
                    </div>
                </li>
            </ul>
            <ul class="box-info">
                <li>
                <div class="slider-container">
                        <div class="slider-label">Thiết lập mức nhiệt độ: <span id="nhietValue">30</span> °C</div>
                        <input type="range" id="nhietRange" min="-50" max="100" value="30" oninput="updateValues()"> <br>
                        <div class="slider-label">Thiết lập mức độ ẩm đất: <span id="adValue">70</span> %</div>
                        <input type="range" id="adRange" min="0" max="100" value="70" oninput="updateValues()">
                    </div>

                </li>
                <li>
                <div class="slider-container">
                        <div class="slider-label">Thiết lập mức ánh sáng: <span id="asValue">1000</span> lux </div>
                        <input type="range" id="asRange" min="0" max="2000" value="1000" oninput="updateValues()">
                    </div>
                </li>
            </ul>

            <!-- Thêm nút lưu -->
            <button id="saveSetting">Lưu</button>
        </div>

        </main>
        <!-- MAIN -->
    </section>
    <!-- CONTENT -->

    <script src="script.js"></script>

</body>

</html>



