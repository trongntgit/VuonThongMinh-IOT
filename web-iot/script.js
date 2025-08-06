const allSideMenu = document.querySelectorAll('#sidebar .side-menu.top li a');

allSideMenu.forEach(item=> {
	const li = item.parentElement;

	item.addEventListener('click', function () {
		allSideMenu.forEach(i=> {
			i.parentElement.classList.remove('active');
		})
		li.classList.add('active');
	})
});




// TOGGLE SIDEBAR
const menuBar = document.querySelector('#content nav .bx.bx-menu');
const sidebar = document.getElementById('sidebar');

menuBar.addEventListener('click', function () {
	sidebar.classList.toggle('hide');
})







const searchButton = document.querySelector('#content nav form .form-input button');
const searchButtonIcon = document.querySelector('#content nav form .form-input button .bx');
const searchForm = document.querySelector('#content nav form');

searchButton.addEventListener('click', function (e) {
	if(window.innerWidth < 576) {
		e.preventDefault();
		searchForm.classList.toggle('show');
		if(searchForm.classList.contains('show')) {
			searchButtonIcon.classList.replace('bx-search', 'bx-x');
		} else {
			searchButtonIcon.classList.replace('bx-x', 'bx-search');
		}
	}
})





if(window.innerWidth < 768) {
	sidebar.classList.add('hide');
} else if(window.innerWidth > 576) {
	searchButtonIcon.classList.replace('bx-x', 'bx-search');
	searchForm.classList.remove('show');
}


window.addEventListener('resize', function () {
	if(this.innerWidth > 576) {
		searchButtonIcon.classList.replace('bx-x', 'bx-search');
		searchForm.classList.remove('show');
	}
})



const switchMode = document.getElementById('switch-mode');

switchMode.addEventListener('change', function () {
	if(this.checked) {
		document.body.classList.add('dark');
	} else {
		document.body.classList.remove('dark');
	}
})



// Hàm ẩn tất cả các nội dung
function hideAllContent() {
    var contentDivs = document.querySelectorAll(".con");
    contentDivs.forEach(function (div) {
        div.style.display = "none";
    });
}

// Hàm hiển thị nội dung của một phần tử cụ thể
function showContent(contentId) {
    var contentDiv = document.getElementById(contentId);
    if (contentDiv) {
        contentDiv.style.display = "block";
    }
}

// Ẩn và hiện các trang liên quan
document.addEventListener("DOMContentLoaded", function () {
    // Ẩn tất cả các nội dung khi trang web được tải
    hideAllContent();

    // Hiển thị nội dung trang chủ khi trang web được tải
    showContent("sensor-value");

    // Lắng nghe sự kiện click trên các thẻ "a"
    var menuItems = document.querySelectorAll(".side-menu.top a");
    menuItems.forEach(function (item) {
        item.addEventListener("click", function (event) {
            // Ngăn chặn hành vi mặc định của thẻ "a"
            event.preventDefault();
            
            // Lấy giá trị thuộc tính "name" của thẻ "a" được click
            var targetContent = item.getAttribute("name");
            // Ẩn tất cả các nội dung
            hideAllContent();

            // Hiển thị nội dung tương ứng với thẻ "a" được click
            showContent(targetContent);
        });
    });
});








document.addEventListener("DOMContentLoaded", function() {
    var client;
    let data = {
        nhiet: 0,
        doam: 0,
        amdat: 0,
        nuoc: 0,
        as: 0,
        ph: 0
    };

    // Kết nối MQTT client
    connectMQTT();

    // Hàm kết nối MQTT client
    function connectMQTT() {
        client = new Paho.MQTT.Client("broker.emqx.io", Number(8083), "");
        // Đăng ký các sự kiện
        client.onConnectionLost = onConnectionLost;
        client.onMessageArrived = onMessageArrived;
        // Kết nối MQTT client
        client.connect({ onSuccess: onConnect });
    }

    // Xử lý khi kết nối thành công
    function onConnect() {
        console.log("MQTT Connected Successfully");
        client.subscribe("baocao");
    }

    // Xử lý khi kết nối bị đóng
    function onConnectionLost(responseObject) {
        if (responseObject.errorCode !== 0) {
            console.log("onConnectionLost:" + responseObject.errorMessage);
            // Thử lại kết nối
            connectMQTT();
        }
    }
    var kt =0;

    // Xử lý khi nhận được tin nhắn từ máy chủ MQTT
    function onMessageArrived(message) {
        console.log("onMessageArrived:" + message.payloadString);
        data = JSON.parse(message.payloadString);
        kt = data.ph;
        // Hiển thị dữ liệu JSON lên trang web
        $("#nhiet").html(data.nhiet + " °C");
        $("#doam").html(data.doam + " %");
        $("#amdat").html(data.amdat + " %");
        $("#nuoc").html(data.nuoc + " %");
        $("#as").html(data.as + " %");
        $("#ph").html(data.ph + " acid");
        var mua = data.mua; // Giả sử 'data.mua' là giá trị nhận từ dữ liệu của bạn
        if (mua == 0) {
            $("#mua").html("Trời nắng");
            $("#weather-icon").attr("src", "./img/sun.png");
        } else {
            $("#mua").html("Trời mưa");
            $("#weather-icon").attr("src", "./img/mua.png");
        }
        if (data.led == 0) {
            $("#led").html("Đang tắt");
            document.getElementById("den").checked = false;
           
        } else {
            $("#led").html("Đang bật");
            document.getElementById("den").checked = true;
        }
        if (data.mc == 0) {
            $("#tt_mc").html("Đang đóng");
            document.getElementById("manche").checked = false;
           
        } else {
            $("#tt_mc").html("Đang mở");
            document.getElementById("manche").checked = true;
        }
        if (data.mb == 0) {
            $("#tt_mb").html("Đang tắt");
            document.getElementById("maybom").checked = false;
           
        } else {
            $("#tt_mb").html("Đang bật");
            document.getElementById("maybom").checked = true;
        }
        if (data.mt == 0) {
            $("#tt_mt").html("Đang tắt");
            document.getElementById("maytuoi").checked = false;
           
        } else {
            $("#tt_mt").html("Đang bật");
            document.getElementById("maytuoi").checked = true;
        }
        // if (data.mb == 0) {
        //     $("#tt_mb").html("Đang tắt");
        //     document.getElementById("maybom").checked = false;
           
        // } else {
        //     $("#tt_mb").html("Đang bật");
        //     document.getElementById("maybom").checked = true;
        // }
            
        setTimeout(function() {
            var phCao = document.getElementById('phValue1').value;
            var phThap = document.getElementById('phValue2').value;
            
            if (data.ph > phCao || data.ph < phThap) {
                emailjs.send("service_i9p993l", "template_fm9a5gs", {
                    ph: data.ph,
                    phCao: phCao,
                    phThap: phThap
                })
                .then(function(response) {
                    console.log('Email sent successfully!', response.status, response.text);
                })
                .catch(function(error) {
                    console.error('Failed to send email:', error);
                });
            }
        }, 5000); // 5000ms = 5 giây
    }


    document.getElementById("den").addEventListener("change", function() {
        var isChecked = this.checked; // Lấy trạng thái mới của checkbox
        var messageText = isChecked ? "bat" : "tat"; // Chuyển đổi sang thông điệp tương ứng
        var message = new Paho.MQTT.Message(messageText);
        message.destinationName = "baocao";
        client.send(message);
        console.log("Toggled:", isChecked ? "On" : "Off");
    });
    
    
    //màn che
    document.getElementById("manche").addEventListener("change", function() {
        var isChecked = this.checked; // Lấy trạng thái mới của checkbox
        var messageText = isChecked ? "batmc" : "tatmc"; // Chuyển đổi sang thông điệp tương ứng
        var message = new Paho.MQTT.Message(messageText);
        message.destinationName = "baocao";
        client.send(message);
        console.log("Toggled:", isChecked ? "On" : "Off");
    });
    
    //Máy bơm
    document.getElementById("maybom").addEventListener("change", function() {
        var isChecked = this.checked; // Lấy trạng thái mới của checkbox
        var messageText = isChecked ? "batmb" : "tatmb"; // Chuyển đổi sang thông điệp tương ứng
        var message = new Paho.MQTT.Message(messageText);
        message.destinationName = "baocao";
        client.send(message);
        console.log("Toggled:", isChecked ? "On" : "Off");
    });
    
    //Máy tưới
    document.getElementById("maytuoi").addEventListener("change", function() {
        var isChecked = this.checked; // Lấy trạng thái mới của checkbox
        var messageText = isChecked ? "batmt" : "tatmt"; // Chuyển đổi sang thông điệp tương ứng
        var message = new Paho.MQTT.Message(messageText);
        message.destinationName = "baocao";
        client.send(message);
        console.log("Toggled:", isChecked ? "On" : "Off");
    });

    // Set trạng thái ph
   // Function to send MQTT message with JSON payload
 
    // Function to send MQTT message with JSON payload
    function sendMQTTMessage(phValue1,phValue2, pumpValue,nhietValue,adValue,asValue) {
        var messageText = phValue1 +","+phValue2+","+pumpValue+","+nhietValue+","+adValue+","+asValue;
        var message = new Paho.MQTT.Message(messageText);
        message.destinationName = "baocao";
        client.send(message);
    }

    // Function to save settings
    function saveSettings() {
        var phValue1 = document.getElementById('phRange1').value;
        var phValue2 = document.getElementById('phRange2').value;
        var pumpValue = document.getElementById('pumpRange').value;
        var nhietValue = document.getElementById('nhietRange').value;
        var asValue = document.getElementById('asRange').value;
        var adValue = document.getElementById('adRange').value;
        sendMQTTMessage(phValue1,phValue2, pumpValue,nhietValue,adValue,asValue);
        console.log("Theeeeeeee");
    }


    // Assign click event to saveButton
    var saveButton = document.getElementById('saveSetting');
    if (saveButton) {
        saveButton.addEventListener('click', saveSettings);
    }
    else{
        console.log("Theeeeeeee neeeee");
    }


  
  
    
    



// Điều khiển giọng nói
// Kiểm tra xem trình duyệt có hỗ trợ Web Speech API hay không
// Đăng ký sự kiện cho nút gửi tin nhắn trong chat box
// Biến global cho Web Speech API
let synth = window.speechSynthesis;

// Kiểm tra xem trình duyệt có hỗ trợ Web Speech API hay không
if ('webkitSpeechRecognition' in window) {
    const recognition = new webkitSpeechRecognition();
    recognition.continuous = false; // Tự động dừng sau khi nhận diện một lần
    recognition.interimResults = false; // Không có kết quả tạm thời
    recognition.lang = 'vi-VN'; // Ngôn ngữ

    // Xử lý khi nhận diện giọng nói thành công
    recognition.onresult = (event) => {
        const speechResult = event.results[0][0].transcript.toLowerCase();
        handleMessage(speechResult);
    };

    // Xử lý khi kết thúc giọng nói
    recognition.onspeechend = () => {
        recognition.stop();
        document.getElementById('status').textContent = "Đã dừng nhận diện giọng nói.";
    };

    // Xử lý khi xảy ra lỗi trong quá trình nhận diện giọng nói
    recognition.onerror = (event) => {
        document.getElementById('status').textContent = `Đã xảy ra lỗi trong quá trình nhận diện: ${event.error}`;
    };

    // Đăng ký sự kiện cho nút bắt đầu nhận diện giọng nói
    document.getElementById('start-button').addEventListener('click', () => {
        recognition.start();
        document.getElementById('status').textContent = "Đang lắng nghe...";
    });
} else {
    // Thông báo nếu trình duyệt không hỗ trợ Web Speech API
    document.getElementById('status').textContent = "Trình duyệt của bạn không hỗ trợ Web Speech API";
}

// Hàm xử lý khi nhận được tin nhắn từ người dùng (đã nhận diện từ giọng nói)
function handleMessage(message) {
    const chatContent = document.getElementById('chat-content');

    // Tạo một div để hiển thị tin nhắn từ người dùng
    let userMessage = document.createElement('div');
    userMessage.classList.add('message', 'user');
    userMessage.textContent = message;

    // Thêm tin nhắn từ người dùng vào phần chat content
    chatContent.appendChild(userMessage);

    // Scroll to the bottom
    chatContent.scrollTop = chatContent.scrollHeight;

    // Gọi hàm xử lý bot response
    handleBotResponse(message);
}

// Hàm xử lý phản hồi từ bot
function handleBotResponse(message) {
    const chatContent = document.getElementById('chat-content');

    // Tạo một div để hiển thị tin nhắn từ bot
    let botMessage = document.createElement('div');
    botMessage.classList.add('message', 'bot');

    // Chuẩn hóa đầu vào để xử lý các ký tự Unicode
    const normalizedMessage = normalizeMessage(message);

    console.log(`Normalized Message: ${normalizedMessage}`);

    // Tách các lệnh dựa trên dấu phẩy và xóa khoảng trắng thừa
    const commands = normalizedMessage.split(',').map(command => command.trim());

    const responses = [];

    // Duyệt qua từng lệnh và xử lý
    commands.forEach(command => {
        if (command === 'bật đèn' || command === 'mở đèn') {
            console.log('Detected command: bật đèn hoặc mở đèn');
            responses.push('Đã bật đèn.');
            var mqttMessage = new Paho.MQTT.Message("bat");
            mqttMessage.destinationName = "baocao";
            client.send(mqttMessage);
        } else if (command === 'tắt đèn') {
            console.log('Detected command: tắt đèn');
            responses.push('Đã tắt đèn.');
            var mqttMessage = new Paho.MQTT.Message("tat");
            mqttMessage.destinationName = "baocao";
            client.send(mqttMessage);
        } else if (command === 'mở màn che' || command === 'mở màn che') {
            console.log('Detected command: mở màn che hoặc mở màn che');
            responses.push('Đã mở màn che.');
            var mqttMessage = new Paho.MQTT.Message("batmc");
            mqttMessage.destinationName = "baocao";
            client.send(mqttMessage);
        } else if (command === 'đóng màn che' || command === 'đóng màn che') {
            console.log('Detected command: đóng màn che hoặc đóng màn che');
            responses.push('Đã đóng màn che.');
            var mqttMessage = new Paho.MQTT.Message("tatmc");
            mqttMessage.destinationName = "baocao";
            client.send(mqttMessage);
        } else if (command === 'bật máy bơm' || command === 'mở máy bơm') {
            console.log('Detected command: bật máy bơm hoặc mở máy bơm');
            responses.push('Đã bật máy bơm.');
            var mqttMessage = new Paho.MQTT.Message("batmb");
            mqttMessage.destinationName = "baocao";
            client.send(mqttMessage);
        } else if (command === 'tắt máy bơm' || command === 'tắt máy bơm') {
            console.log('Detected command: tắt máy bơm hoặc tắt máy bơm');
            responses.push('Đã tắt máy bơm.');
            var mqttMessage = new Paho.MQTT.Message("tatmb");
            mqttMessage.destinationName = "baocao";
            client.send(mqttMessage);
        } else if (command === 'bật máy tưới' || command === 'mở máy tưới') {
            console.log('Detected command: bật máy tưới hoặc mở máy tưới');
            responses.push('Đã bật máy tưới.');
            var mqttMessage = new Paho.MQTT.Message("batmt");
            mqttMessage.destinationName = "baocao";
            client.send(mqttMessage);
        } else if (command === 'tắt máy tưới' || command === 'tắt máy tưới') {
            console.log('Detected command: tắt máy tưới hoặc tắt máy tưới');
            responses.push('Đã tắt máy tưới.');
            var mqttMessage = new Paho.MQTT.Message("tatmt");
            mqttMessage.destinationName = "baocao";
            client.send(mqttMessage);
        } else if (command === 'hello' || command === 'xin chào') {
            console.log('Detected command: hello hoặc xin chào');
            responses.push('Xin chào! Có gì tôi có thể giúp bạn?');
        } else if (command.includes('thế nào')) {
            console.log('Detected command: bạn hôm nay thế nào');
            const sensorData = `
                Nhiệt độ: ${data.nhiet.toFixed(2)} °C,
                Độ ẩm: ${data.doam.toFixed(1)} %,
                Độ ẩm đất: ${data.amdat.toFixed(1)} %,
                Nước: ${data.nuoc.toFixed(1)} %,
                Ánh sáng: ${data.as.toFixed(1)} lux,
                pH: ${data.ph.toFixed(1)} acid
            `;
            responses.push(sensorData.trim());
        } else {
            console.log('Command not recognized');
            responses.push('Xin lỗi, tôi không hiểu. Vui lòng thử lại.');
        }
    });
    
    // Gộp các phản hồi lại và thêm vào phần chat content
    botMessage.textContent = responses.join(' ');
    chatContent.appendChild(botMessage);

    // Scroll to the bottom
    chatContent.scrollTop = chatContent.scrollHeight;

    // Đọc nội dung phản hồi từ bot
    readBotMessage(botMessage.textContent);
}


// Hàm đọc nội dung từ bot bằng giọng nói
function readBotMessage(text) {
    // Tạo một đoạn văn bản để đọc
    let utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'vi-VN'; // Đặt ngôn ngữ là Tiếng Việt

    // Bắt đầu đọc và xử lý lỗi
    synth.speak(utterance);
    utterance.onend = function(event) {
        console.log('Đã đọc xong.');
    };
    utterance.onerror = function(event) {
        console.error('Lỗi khi đọc: ' + event.error);
    };
}

// Hàm chuẩn hóa đầu vào để xử lý các ký tự Unicode
function normalizeMessage(message) {
    // Sử dụng chuẩn NFC để chuẩn hóa chuỗi
    console.log(message.trim().toLowerCase().normalize('NFC'));
    return message.trim().toLowerCase().normalize('NFC');
}

// Đăng ký sự kiện cho nút gửi tin nhắn trong chat box
document.getElementById('send-btn').addEventListener('click', sendMessage);

// Hàm xử lý khi người dùng gửi tin nhắn trong chat box
function sendMessage() {
    const messageInput = document.getElementById('chat-message');
    const message = messageInput.value.trim().toLowerCase(); // Chuyển đổi tin nhắn thành chữ thường
    if (message === '') return;

    const chatContent = document.getElementById('chat-content');

    // Tạo một div để hiển thị tin nhắn từ người dùng
    let userMessage = document.createElement('div');
    userMessage.classList.add('message', 'user');
    userMessage.textContent = message;

    // Thêm tin nhắn từ người dùng vào phần chat content
    chatContent.appendChild(userMessage);

    // Clear the input
    messageInput.value = '';

    // Scroll to the bottom
    chatContent.scrollTop = 0;

    // Gọi hàm xử lý bot response sau 0.5 giây
    setTimeout(() => {
        handleBotResponse(message);
    }, 3000);
}

// Xử lý khi nhấp vào nút "Đọc nội dung"
document.getElementById('read-aloud-btn').addEventListener('click', () => {
    const chatContent = document.getElementById('chat-content');
    const lastMessage = chatContent.lastChild.textContent;

    if (synth.speaking) {
        synth.cancel(); // Hủy bỏ lời đọc hiện tại nếu có
    }

    // Tạo một đoạn văn bản để đọc
    let utterance = new SpeechSynthesisUtterance(lastMessage);
    utterance.lang = 'vi-VN'; // Đặt ngôn ngữ là Tiếng Việt
    utterance.rate = 1.2; // Ví dụ: đọc nhanh hơn 1.5 lần

    // Bắt đầu đọc và xử lý lỗi
    synth.speak(utterance);
    utterance.onend = function(event) {
        console.log('Đã đọc xong.');
    };
    utterance.onerror = function(event) {
        console.error('Lỗi khi đọc: ' + event.error);
    };
});


// document.getElementById('send-btn').addEventListener('click', sendMessage);

// function sendMessage() {
//     const messageInput = document.getElementById('chat-message');
//     const message = messageInput.value.trim();
//     if (message === '') return;

//     const chatContent = document.getElementById('chat-content');
//     const userMessage = document.createElement('div');
//     userMessage.classList.add('message', 'user');
//     userMessage.textContent = message;
//     chatContent.appendChild(userMessage);

//     // Clear the input
//     messageInput.value = '';

//     // Simulate bot response
//     setTimeout(() => {
//         const botMessage = document.createElement('div');
//         botMessage.classList.add('message', 'bot');
//         botMessage.textContent = 'Vườn đang trả lời bạn.';
//         chatContent.appendChild(botMessage);

//         // Scroll to the bottom
//         chatContent.scrollTop = chatContent.scrollHeight;
//     }, 1000);
// }

// Phần setting


});






// Vẽ biểu đồ PH
document.addEventListener("DOMContentLoaded", function() {
    const sensorChartPh = document.getElementById('sensorChart-ph');
    let chartPh = null;
    let isFirstLoadPh = true; // Biến cờ để kiểm tra lần load đầu tiên

    // Gọi hàm fetchDataAndCreateChart khi trang web được load
    fetchDataAndCreateChartPh('initial_date_value'); // Thay 'initial_date_value' bằng giá trị ngày mặc định nếu cần

    // Xử lý sự kiện thay đổi selectDate
    document.getElementById('selectDate-ph').addEventListener('change', function() {
        const selectedDate = this.value;
        console.log(selectedDate);
        fetchDataAndCreateChartPh(selectedDate);
    });

    async function fetchDataAndCreateChartPh(date) {
        try {
            const data = await fetchDataPh(date);
            if (data) {
                updateChartPh(data);
            } else {
                console.error('No data fetched');
            }
        } catch (error) {
            console.error('Fetch error:', error);
        }
    }

    async function fetchDataPh(date) {
        try {
            const response = await fetch(`get_data.php?date=${date}`);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return await response.json();
        } catch (error) {
            console.error('Fetch error:', error);
            return null;
        }
    }

    function updateChartPh(data) {
        const timestamps = data.map(entry => moment(entry.ngay).toISOString());
        const values = data.map(entry => entry.giatri);
        const minTimestamp = moment(timestamps[0]).startOf('day').toISOString();
        const maxTimestamp = moment(timestamps[timestamps.length - 1]).endOf('day').toISOString();
        if (chartPh) {
            chartPh.destroy();
        }

        const ctx1 = sensorChartPh.getContext('2d');
        chartPh = new Chart(ctx1, {
            type: 'bar',
            data: {
                labels: timestamps.map(timestamp => moment(timestamp).format('MMM DD, YYYY HH:mm:ss')),
                datasets: [{
                    label: 'Giá trị pH',
                    data: values,
                    borderColor: 'rgba(255, 99, 132, 1)',
                    backgroundColor: 'rgba(255, 99, 132, 0.2)',
                    borderWidth: 3,
                    barThickness: 20,
                    pointBackgroundColor: 'rgba(255, 99, 132, 1)',
                    pointBorderColor: 'rgba(255, 99, 132, 1)',
                    pointHoverBackgroundColor: 'rgba(255, 99, 132, 1)',
                    pointHoverBorderColor: 'rgba(255, 99, 132, 1)'
                }]
            },
            options: {
                plugins: {
                    datalabels: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        type: 'time',
                        time: {
                            unit: 'hour',
                            tooltipFormat: 'MMM DD, YYYY HH:mm:ss'
                        },
                        title: {
                            display: true,
                            text: 'Thời gian',
                            color: 'rgba(0, 0, 0, 1)'
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        ticks: {
                            maxRotation: 45,
                            autoSkip: true,
                            maxTicksLimit: 10
                        },
                        // min: minTimestamp, // Bổ sung lại min và max
                        // max: maxTimestamp
                    },
                    y: {
                        min: 0,
                        max: 14,
                        title: {
                            display: true,
                            text: 'Giá trị',
                            color: 'rgba(0, 0, 0, 1)'
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        }
                    }
                }
            }
        });

        // Sau khi vẽ biểu đồ lần đầu, đặt isFirstLoad thành false
        isFirstLoadPh = false;
    }

  
    
});
// PH trung bình

document.addEventListener("DOMContentLoaded", function() {
    // Sử dụng AJAX để lấy dữ liệu từ tệp PHP
    fetch('phtb.php')
        .then(response => response.json())
        .then(dataFromPHP => {
            console.log(dataFromPHP); // Kiểm tra xem dữ liệu đã lấy được chưa
            // Tạo dữ liệu cho biểu đồ
            const labels = dataFromPHP.map(item => item.ngay);
            const values = dataFromPHP.map(item => parseFloat(item.avg_value));

            const ctx = document.getElementById('sensorChart-phTB').getContext('2d');
            new Chart(ctx, {
                type: 'pie',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Average Humidity',
                        data: values,
                        backgroundColor: [
                            'rgb(54, 162, 235)',   // Xanh dương
                            'rgb(255, 99, 132)',   // Đỏ
                            'rgb(255, 206, 86)',   // Vàng
                            'rgb(75, 192, 192)',   // Xanh lam
                            'rgb(153, 102, 255)',  // Tím
                            'rgb(255, 159, 64)',   // Cam
                            'rgb(255, 99, 132)',   // Đỏ
                            'rgb(54, 162, 235)',   // Xanh dương
                            'rgb(255, 206, 86)',   // Vàng
                            'rgb(75, 192, 192)',   // Xanh lam
                            'rgb(153, 102, 255)',  // Tím
                            'rgb(255, 159, 64)'    // Cam
                        ],
                        borderColor: [
                            'rgba(54, 162, 235, 1)',
                            'rgba(255, 99, 132, 1)',
                            'rgba(255, 206, 86, 1)',
                            'rgba(75, 192, 192, 1)',
                            'rgba(153, 102, 255, 1)',
                            'rgba(255, 159, 64, 1)',
                            'rgba(255, 99, 132, 1)',
                            'rgba(54, 162, 235, 1)',
                            'rgba(255, 206, 86, 1)',
                            'rgba(75, 192, 192, 1)',
                            'rgba(153, 102, 255, 1)',
                            'rgba(255, 159, 64, 1)'
                        ],
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'top',
                        },
                        title: {
                            display: true,
                            text: 'PH TRUNG BÌNH'
                        }
                    }
                }
            });
            
            
        })
        .catch(error => console.error('Error fetching data:', error));
});



// vẽ sơ đồ nhiệt
document.addEventListener("DOMContentLoaded", function() {
    console.log("DOM Content Loaded");

    const sensorChartNhiet = document.getElementById('sensorChart-nhiet');
    if (!sensorChartNhiet) {
        console.error('Không tìm thấy phần tử canvas với id "sensorChart-nhiet"');
        return;
    }

    let chartNhiet = null;
    let isFirstLoadNhiet = true; // Biến cờ để kiểm tra lần load đầu tiên

    // Gọi hàm fetchDataAndCreateChart khi trang web được load
    fetchDataAndCreateChartNhiet('2024-06-19'); // Thay '2024-06-19' bằng giá trị ngày mặc định nếu cần
    console.log("Gọi hàm fetchDataAndCreateChartNhiet với giá trị ngày mặc định");

    // Xử lý sự kiện thay đổi selectDate
    const selectDateNhiet = document.getElementById('selectDate-nhiet');
    if (!selectDateNhiet) {
        console.error('Không tìm thấy phần tử select với id "selectDate-nhiet"');
        return;
    }

    selectDateNhiet.addEventListener('change', function() {
        const selectedDate = this.value;
        console.log("Ngày được chọn (Nhiệt độ): " + selectedDate); // Thông báo sự thay đổi
        fetchDataAndCreateChartNhiet(selectedDate);
    });

    async function fetchDataAndCreateChartNhiet(date) {
        console.log("Fetching data for date: " + date);
        try {
            const data = await fetchDataNhiet(date);
            console.log("Data fetched:", data);
            if (data) {
                updateChartNhiet(data);
            } else {
                console.error('No data fetched');
            }
        } catch (error) {
            console.error('Fetch error:', error);
        }
    }

    async function fetchDataNhiet(date) {
        console.log("Fetching data from server for date: " + date);
        try {
            const response = await fetch(`get_datadht.php?date=${date}`);
            console.log("Server response:", response);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return await response.json();
        } catch (error) {
            console.error('Fetch error:', error);
            return null;
        }
    }

    function updateChartNhiet(data) {
        console.log("Updating chart with data:", data);
        const timestamps = data.map(entry => moment(entry.ngay).toISOString());
        const values = data.map(entry => entry.nhietdo);
        const minTimestamp = moment(timestamps[0]).startOf('day').toISOString();
        const maxTimestamp = moment(timestamps[timestamps.length - 1]).endOf('day').toISOString();
        if (chartNhiet) {
            chartNhiet.destroy();
        }

        const ctx2 = sensorChartNhiet.getContext('2d');
        chartNhiet = new Chart(ctx2, {
            type: 'bar',
            data: {
                labels: timestamps.map(timestamp => moment(timestamp).format('MMM DD, YYYY HH:mm:ss')),
                datasets: [{
                    label: 'Nhiệt độ', // Sửa nhãn của biểu đồ thành tiếng Việt
                    data: values,
                    borderColor: 'rgba(255, 99, 132, 1)',
                    backgroundColor: 'rgba(255, 99, 132, 0.2)',
                    borderWidth: 3,
                    barThickness: 20,
                    pointBackgroundColor: 'rgba(255, 99, 132, 1)',
                    pointBorderColor: 'rgba(255, 99, 132, 1)',
                    pointHoverBackgroundColor: 'rgba(255, 99, 132, 1)',
                    pointHoverBorderColor: 'rgba(255, 99, 132, 1)'
                }]
            },
            options: {
                plugins: {
                    datalabels: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        type: 'time',
                        time: {
                            unit: 'hour',
                            tooltipFormat: 'MMM DD, YYYY HH:mm:ss'
                        },
                        title: {
                            display: true,
                            text: 'Thời gian',
                            color: 'rgba(0, 0, 0, 1)'
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        ticks: {
                            maxRotation: 45,
                            autoSkip: true,
                            maxTicksLimit: 10
                        },
                        // min: minTimestamp,
                        // max: maxTimestamp
                    },
                    y: {
                        min: 0,
                        max: 50, // Điều chỉnh giá trị max của trục y nếu cần thiết
                        title: {
                            display: true,
                            text: 'Nhiệt độ (°C)',
                            color: 'rgba(0, 0, 0, 1)'
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        }
                    }
                }
            }
        });

        // Sau khi vẽ biểu đồ lần đầu, đặt isFirstLoad thành false
        isFirstLoadNhiet = false;
        console.log("Chart updated");
    }
});


// Nhiệt trung bình
document.addEventListener("DOMContentLoaded", function() {
    // Sử dụng AJAX để lấy dữ liệu từ tệp PHP
    fetch('nhiettb.php')
        .then(response => response.json())
        .then(dataFromPHP => {
            console.log(dataFromPHP); // Kiểm tra xem dữ liệu đã lấy được chưa
            // Tạo dữ liệu cho biểu đồ
            const labels = dataFromPHP.map(item => item.ngay);
            const values = dataFromPHP.map(item => parseFloat(item.avg_value));

            const ctx = document.getElementById('sensorChart-nhieTB').getContext('2d');
            new Chart(ctx, {
                type: 'pie',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Average Sensor Value',
                        data: values,
                        backgroundColor: [
                            'rgb(255, 99, 132)',
                            'rgb(54, 162, 235)',
                            'rgb(255, 206, 86)',
                            'rgb(75, 192, 192)',
                            'rgb(153, 102, 255)',
                            'rgb(255, 159, 64)',
                            'rgb(255, 99, 132)',
                            'rgb(54, 162, 235)',
                            'rgb(255, 206, 86)',
                            'rgb(75, 192, 192)',
                            'rgb(153, 102, 255)',
                            'rgb(255, 159, 64)'
                        ],
                        borderColor: [
                            'rgba(255, 99, 132, 1)',
                            'rgba(54, 162, 235, 1)',
                            'rgba(255, 206, 86, 1)',
                            'rgba(75, 192, 192, 1)',
                            'rgba(153, 102, 255, 1)',
                            'rgba(255, 159, 64, 1)',
                            'rgba(255, 99, 132, 1)',
                            'rgba(54, 162, 235, 1)',
                            'rgba(255, 206, 86, 1)',
                            'rgba(75, 192, 192, 1)',
                            'rgba(153, 102, 255, 1)',
                            'rgba(255, 159, 64, 1)'
                        ],
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'top',
                        },
                        title: {
                            display: true,
                            text: 'NHIỆT ĐỘ TRUNG BÌNH'
                        }
                    }
                }
            });
            
        })
        .catch(error => console.error('Error fetching data:', error));
});



// vẽ sơ đồ độ ẩm
document.addEventListener("DOMContentLoaded", function() {
    console.log("DOM Content Loaded");

    const sensorChartDoam = document.getElementById('sensorChart-doam');
    if (!sensorChartDoam) {
        console.error('Không tìm thấy phần tử canvas với id "sensorChart-doam"');
        return;
    }

    let chartDoam = null;
    let isFirstLoadDoam = true; // Biến cờ để kiểm tra lần load đầu tiên

    // Gọi hàm fetchDataAndCreateChart khi trang web được load
    fetchDataAndCreateChartDoam('2024-06-19'); // Thay '2024-06-19' bằng giá trị ngày mặc định nếu cần
    console.log("Gọi hàm fetchDataAndCreateChartDoam với giá trị ngày mặc định");

    // Xử lý sự kiện thay đổi selectDate
    const selectDateDoam = document.getElementById('selectDate-doam');
    if (!selectDateDoam) {
        console.error('Không tìm thấy phần tử select với id "selectDate-doam"');
        return;
    }

    selectDateDoam.addEventListener('change', function() {
        const selectedDate = this.value;
        console.log("Ngày được chọn (Độ ẩm): " + selectedDate); // Thông báo sự thay đổi
        fetchDataAndCreateChartDoam(selectedDate);
    });

    async function fetchDataAndCreateChartDoam(date) {
        console.log("Fetching data for date: " + date);
        try {
            const data = await fetchDataDoam(date);
            console.log("Data fetched:", data);
            if (data) {
                updateChartDoam(data);
            } else {
                console.error('No data fetched');
            }
        } catch (error) {
            console.error('Fetch error:', error);
        }
    }

    async function fetchDataDoam(date) {
        console.log("Fetching data from server for date: " + date);
        try {
            const response = await fetch(`get_datadht.php?date=${date}`);
            console.log("Server response:", response);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return await response.json();
        } catch (error) {
            console.error('Fetch error:', error);
            return null;
        }
    }

    function updateChartDoam(data) {
        console.log("Updating chart with data:", data);
        const timestamps = data.map(entry => moment(entry.ngay).toISOString());
        const values = data.map(entry => entry.doam);
        const minTimestamp = moment(timestamps[0]).startOf('day').toISOString();
        const maxTimestamp = moment(timestamps[timestamps.length - 1]).endOf('day').toISOString();
        if (chartDoam) {
            chartDoam.destroy();
        }

        const ctx2 = sensorChartDoam.getContext('2d');
        chartDoam = new Chart(ctx2, {
            type: 'bar',
            data: {
                labels: timestamps.map(timestamp => moment(timestamp).format('MMM DD, YYYY HH:mm:ss')),
                datasets: [{
                    label: 'Độ ẩm', // Sửa nhãn của biểu đồ thành tiếng Việt
                    data: values,
                    borderColor: 'rgba(75, 192, 192, 1)',
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    borderWidth: 3,
                    barThickness: 20,
                    pointBackgroundColor: 'rgba(75, 192, 192, 1)',
                    pointBorderColor: 'rgba(75, 192, 192, 1)',
                    pointHoverBackgroundColor: 'rgba(75, 192, 192, 1)',
                    pointHoverBorderColor: 'rgba(75, 192, 192, 1)'
                }]
            },
            options: {
                plugins: {
                    datalabels: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        type: 'time',
                        time: {
                            unit: 'hour',
                            tooltipFormat: 'MMM DD, YYYY HH:mm:ss'
                        },
                        title: {
                            display: true,
                            text: 'Thời gian',
                            color: 'rgba(0, 0, 0, 1)'
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        ticks: {
                            maxRotation: 45,
                            autoSkip: true,
                            maxTicksLimit: 10
                        },
                        // min: minTimestamp,
                        // max: maxTimestamp
                    },
                    y: {
                        min: 0,
                        max: 100, // Điều chỉnh giá trị max của trục y nếu cần thiết
                        title: {
                            display: true,
                            text: 'Độ ẩm (%)',
                            color: 'rgba(0, 0, 0, 1)'
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        }
                    }
                }
            }
        });

        // Sau khi vẽ biểu đồ lần đầu, đặt isFirstLoad thành false
        isFirstLoadDoam = false;
        console.log("Chart updated");
    }
});

// ĐỌ ẩm trung bình
document.addEventListener("DOMContentLoaded", function() {
    // Sử dụng AJAX để lấy dữ liệu từ tệp PHP
    fetch('amtb.php')
        .then(response => response.json())
        .then(dataFromPHP => {
            console.log(dataFromPHP); // Kiểm tra xem dữ liệu đã lấy được chưa
            // Tạo dữ liệu cho biểu đồ
            const labels = dataFromPHP.map(item => item.ngay);
            const values = dataFromPHP.map(item => parseFloat(item.avg_value));

            const ctx = document.getElementById('sensorChart-doamTB').getContext('2d');
            new Chart(ctx, {
                type: 'pie',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Average Humidity',
                        data: values,
                        backgroundColor: [
                            'rgb(54, 162, 235)',   // Xanh dương
                            'rgb(255, 99, 132)',   // Đỏ
                            'rgb(255, 206, 86)',   // Vàng
                            'rgb(75, 192, 192)',   // Xanh lam
                            'rgb(153, 102, 255)',  // Tím
                            'rgb(255, 159, 64)',   // Cam
                            'rgb(255, 99, 132)',   // Đỏ
                            'rgb(54, 162, 235)',   // Xanh dương
                            'rgb(255, 206, 86)',   // Vàng
                            'rgb(75, 192, 192)',   // Xanh lam
                            'rgb(153, 102, 255)',  // Tím
                            'rgb(255, 159, 64)'    // Cam
                        ],
                        borderColor: [
                            'rgba(54, 162, 235, 1)',
                            'rgba(255, 99, 132, 1)',
                            'rgba(255, 206, 86, 1)',
                            'rgba(75, 192, 192, 1)',
                            'rgba(153, 102, 255, 1)',
                            'rgba(255, 159, 64, 1)',
                            'rgba(255, 99, 132, 1)',
                            'rgba(54, 162, 235, 1)',
                            'rgba(255, 206, 86, 1)',
                            'rgba(75, 192, 192, 1)',
                            'rgba(153, 102, 255, 1)',
                            'rgba(255, 159, 64, 1)'
                        ],
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'top',
                        },
                        title: {
                            display: true,
                            text: 'ĐỘ ẨM TRUNG BÌNH'
                        }
                    }
                }
            });
            
            
        })
        .catch(error => console.error('Error fetching data:', error));
});

// Vé sơ đồ ánh sáng theo ngày

document.addEventListener("DOMContentLoaded", function() {
    console.log("DOM Content Loaded");

    const sensorChartDoam = document.getElementById('sensorChart-AS');
    if (!sensorChartDoam) {
        console.error('Không tìm thấy phần tử canvas với id "sensorChart-AS"');
        return;
    }

    let chartDoam = null;
    let isFirstLoadDoam = true; // Biến cờ để kiểm tra lần load đầu tiên

    // Gọi hàm fetchDataAndCreateChart khi trang web được load
    fetchDataAndCreateChartDoam('2024-06-19'); // Thay '2024-06-19' bằng giá trị ngày mặc định nếu cần
    console.log("Gọi hàm fetchDataAndCreateChartDoam với giá trị ngày mặc định");

    // Xử lý sự kiện thay đổi selectDate
    const selectDateDoam = document.getElementById('selectDate-AS');
    if (!selectDateDoam) {
        console.error('Không tìm thấy phần tử select với id "selectDate-AS"');
        return;
    }

    selectDateDoam.addEventListener('change', function() {
        const selectedDate = this.value;
        console.log("Ngày được chọn (Độ ẩm): " + selectedDate); // Thông báo sự thay đổi
        fetchDataAndCreateChartDoam(selectedDate);
    });

    async function fetchDataAndCreateChartDoam(date) {
        console.log("Fetching data for date: " + date);
        try {
            const data = await fetchDataDoam(date);
            console.log("Data fetched:", data);
            if (data) {
                updateChartDoam(data);
            } else {
                console.error('No data fetched');
            }
        } catch (error) {
            console.error('Fetch error:', error);
        }
    }

    async function fetchDataDoam(date) {
        console.log("Fetching data from server for date: " + date);
        try {
            const response = await fetch(`get_datadht.php?date=${date}`);
            console.log("Server response:", response);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return await response.json();
        } catch (error) {
            console.error('Fetch error:', error);
            return null;
        }
    }

    function updateChartDoam(data) {
        console.log("Updating chart with data:", data);
        const timestamps = data.map(entry => moment(entry.ngay).toISOString());
        const values = data.map(entry => entry.doam);
        const minTimestamp = moment(timestamps[0]).startOf('day').toISOString();
        const maxTimestamp = moment(timestamps[timestamps.length - 1]).endOf('day').toISOString();
        if (chartDoam) {
            chartDoam.destroy();
        }

        const ctx2 = sensorChartDoam.getContext('2d');
        chartDoam = new Chart(ctx2, {
            type: 'bar',
            data: {
                labels: timestamps.map(timestamp => moment(timestamp).format('MMM DD, YYYY HH:mm:ss')),
                datasets: [{
                    label: 'Ánh sáng', // Sửa nhãn của biểu đồ thành tiếng Việt
                    data: values,
                    borderColor: 'rgba(75, 192, 192, 1)',
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    borderWidth: 3,
                    barThickness: 20,
                    pointBackgroundColor: 'rgba(75, 192, 192, 1)',
                    pointBorderColor: 'rgba(75, 192, 192, 1)',
                    pointHoverBackgroundColor: 'rgba(75, 192, 192, 1)',
                    pointHoverBorderColor: 'rgba(75, 192, 192, 1)'
                }]
            },
            options: {
                plugins: {
                    datalabels: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        type: 'time',
                        time: {
                            unit: 'hour',
                            tooltipFormat: 'MMM DD, YYYY HH:mm:ss'
                        },
                        title: {
                            display: true,
                            text: 'Thời gian',
                            color: 'rgba(0, 0, 0, 1)'
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        ticks: {
                            maxRotation: 45,
                            autoSkip: true,
                            maxTicksLimit: 10
                        },
                        // min: minTimestamp,
                        // max: maxTimestamp
                    },
                    y: {
                        min: 0,
                        max: 100, // Điều chỉnh giá trị max của trục y nếu cần thiết
                        title: {
                            display: true,
                            text: 'Ánh sáng (Lux)',
                            color: 'rgba(0, 0, 0, 1)'
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        }
                    }
                }
            }
        });

        // Sau khi vẽ biểu đồ lần đầu, đặt isFirstLoad thành false
        isFirstLoadDoam = false;
        console.log("Chart updated");
    }
});


// Ánh sáng trung bình
document.addEventListener("DOMContentLoaded", function() {
    // Sử dụng AJAX để lấy dữ liệu từ tệp PHP
    fetch('astb.php')
        .then(response => response.json())
        .then(dataFromPHP => {
            console.log(dataFromPHP); // Kiểm tra xem dữ liệu đã lấy được chưa
            // Tạo dữ liệu cho biểu đồ
            const labels = dataFromPHP.map(item => item.ngay);
            const values = dataFromPHP.map(item => parseFloat(item.avg_value));

            const ctx = document.getElementById('sensorChart-ASTB').getContext('2d');
            new Chart(ctx, {
                type: 'pie',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Average Humidity',
                        data: values,
                        backgroundColor: [
                            'rgb(54, 162, 235)',   // Xanh dương
                            'rgb(255, 99, 132)',   // Đỏ
                            'rgb(255, 206, 86)',   // Vàng
                            'rgb(75, 192, 192)',   // Xanh lam
                            'rgb(153, 102, 255)',  // Tím
                            'rgb(255, 159, 64)',   // Cam
                            'rgb(255, 99, 132)',   // Đỏ
                            'rgb(54, 162, 235)',   // Xanh dương
                            'rgb(255, 206, 86)',   // Vàng
                            'rgb(75, 192, 192)',   // Xanh lam
                            'rgb(153, 102, 255)',  // Tím
                            'rgb(255, 159, 64)'    // Cam
                        ],
                        borderColor: [
                            'rgba(54, 162, 235, 1)',
                            'rgba(255, 99, 132, 1)',
                            'rgba(255, 206, 86, 1)',
                            'rgba(75, 192, 192, 1)',
                            'rgba(153, 102, 255, 1)',
                            'rgba(255, 159, 64, 1)',
                            'rgba(255, 99, 132, 1)',
                            'rgba(54, 162, 235, 1)',
                            'rgba(255, 206, 86, 1)',
                            'rgba(75, 192, 192, 1)',
                            'rgba(153, 102, 255, 1)',
                            'rgba(255, 159, 64, 1)'
                        ],
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'top',
                        },
                        title: {
                            display: true,
                            text: 'ÁNH SÁNG TRUNG BÌNH'
                        }
                    }
                }
            });
            
            
        })
        .catch(error => console.error('Error fetching data:', error));
});


function updateValues() {
    var phValue1 = document.getElementById('phRange1').value;
    var phValue2 = document.getElementById('phRange2').value;
    var pumpValue = document.getElementById('pumpRange').value;
    var nhietValue = document.getElementById('nhietRange').value;
    var adValue = document.getElementById('adRange').value;
    var asValue = document.getElementById('asRange').value;
    var pumpValue = document.getElementById('pumpRange').value;
    
    document.getElementById('phValue1').innerText = phValue1;
    document.getElementById('phValue2').innerText = phValue2;
    document.getElementById('pumpValue').innerText = pumpValue;
    document.getElementById('nhietValue').innerText = nhietValue;
    document.getElementById('adValue').innerText = adValue;
    document.getElementById('asValue').innerText = asValue;
    
   
}
  // Function to save settings
  document.getElementById('logout').addEventListener('click', function(event) {
    event.preventDefault(); // Ngăn chặn hành vi mặc định của liên kết

    // Thực hiện hành động đăng xuất (ví dụ: xóa token, chuyển hướng đến trang đăng nhập, v.v.)
    // Đây là một ví dụ đơn giản xóa token và chuyển hướng đến trang đăng nhập
    localStorage.removeItem('token'); // hoặc sessionStorage.removeItem('token');
    alert('Đã đăng xuất');
    window.location.href = './dangnhap.php'; // Chuyển hướng đến trang đăng nhập
});