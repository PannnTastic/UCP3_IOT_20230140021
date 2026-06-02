fetch("http://ai.suryaformosa.com/datasensortwoloc.json")
    .then(function(response) { return response.json(); })
    .then(function(jsonData) {
        document.getElementById('status').textContent = "Data berhasil diambil";

        var sensordata = jsonData.datasensorreport[0].sensordata;

        
        var lokasi1 = sensordata.filter(function(d) { return d.sensor_id === "1"; });
        var lokasi2 = sensordata.filter(function(d) { return d.sensor_id === "2"; });

        
        var labels = lokasi1.map(function(d) {
            return d.timestamp.split("T")[0];
        });

        
        var sensorList = ["temperature", "humidity", "pressure"];

        var container = document.getElementById('chart-container');

        for (var i = 0; i < sensorList.length; i++) {
            var sensor = sensorList[i];

            var canvas = document.createElement('canvas');
            canvas.id = 'chart' + i;
            container.appendChild(canvas);
            container.appendChild(document.createElement('br'));

            var values1 = lokasi1.map(function(d) { return d[sensor]; });
            var values2 = lokasi2.map(function(d) { return d[sensor]; });

            var ctx = document.getElementById(canvas.id).getContext('2d');
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [
                        {
                            label: 'Sensor 1 (Lat: 37.77, Lng: -120.41)',
                            data: values1,
                            borderColor: 'blue',
                            fill: false
                        },
                        {
                            label: 'Sensor 2 (Lat: 20.66, Lng: -200.53)',
                            data: values2,
                            borderColor: 'red',
                            fill: false
                        }
                    ]
                },
                options: {
                    plugins: {
                        title: { display: true, text: sensor.toUpperCase() }
                    }
                }
            });
        }
    })
    .catch(function(err) {
        document.getElementById('status').textContent = "Gagal mengambil data: " + err.message;
    });
