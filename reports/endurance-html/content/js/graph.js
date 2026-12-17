/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 11.0, "minX": 0.0, "maxY": 1735.0, "series": [{"data": [[0.0, 11.0], [0.1, 12.0], [0.2, 13.0], [0.3, 13.0], [0.4, 14.0], [0.5, 14.0], [0.6, 14.0], [0.7, 14.0], [0.8, 14.0], [0.9, 15.0], [1.0, 15.0], [1.1, 15.0], [1.2, 15.0], [1.3, 15.0], [1.4, 15.0], [1.5, 16.0], [1.6, 16.0], [1.7, 16.0], [1.8, 16.0], [1.9, 16.0], [2.0, 17.0], [2.1, 17.0], [2.2, 17.0], [2.3, 17.0], [2.4, 17.0], [2.5, 17.0], [2.6, 18.0], [2.7, 18.0], [2.8, 18.0], [2.9, 18.0], [3.0, 18.0], [3.1, 18.0], [3.2, 18.0], [3.3, 19.0], [3.4, 19.0], [3.5, 19.0], [3.6, 19.0], [3.7, 19.0], [3.8, 19.0], [3.9, 19.0], [4.0, 20.0], [4.1, 20.0], [4.2, 20.0], [4.3, 20.0], [4.4, 20.0], [4.5, 20.0], [4.6, 21.0], [4.7, 21.0], [4.8, 21.0], [4.9, 21.0], [5.0, 22.0], [5.1, 22.0], [5.2, 22.0], [5.3, 22.0], [5.4, 22.0], [5.5, 23.0], [5.6, 23.0], [5.7, 23.0], [5.8, 24.0], [5.9, 24.0], [6.0, 24.0], [6.1, 25.0], [6.2, 25.0], [6.3, 25.0], [6.4, 26.0], [6.5, 26.0], [6.6, 26.0], [6.7, 26.0], [6.8, 27.0], [6.9, 27.0], [7.0, 27.0], [7.1, 27.0], [7.2, 27.0], [7.3, 27.0], [7.4, 28.0], [7.5, 28.0], [7.6, 28.0], [7.7, 28.0], [7.8, 28.0], [7.9, 28.0], [8.0, 28.0], [8.1, 28.0], [8.2, 29.0], [8.3, 29.0], [8.4, 29.0], [8.5, 29.0], [8.6, 29.0], [8.7, 29.0], [8.8, 30.0], [8.9, 30.0], [9.0, 30.0], [9.1, 30.0], [9.2, 30.0], [9.3, 30.0], [9.4, 30.0], [9.5, 30.0], [9.6, 30.0], [9.7, 30.0], [9.8, 31.0], [9.9, 31.0], [10.0, 31.0], [10.1, 31.0], [10.2, 31.0], [10.3, 31.0], [10.4, 31.0], [10.5, 31.0], [10.6, 32.0], [10.7, 32.0], [10.8, 32.0], [10.9, 32.0], [11.0, 32.0], [11.1, 32.0], [11.2, 32.0], [11.3, 32.0], [11.4, 33.0], [11.5, 33.0], [11.6, 33.0], [11.7, 33.0], [11.8, 33.0], [11.9, 33.0], [12.0, 33.0], [12.1, 33.0], [12.2, 34.0], [12.3, 34.0], [12.4, 34.0], [12.5, 34.0], [12.6, 34.0], [12.7, 34.0], [12.8, 34.0], [12.9, 34.0], [13.0, 35.0], [13.1, 35.0], [13.2, 35.0], [13.3, 35.0], [13.4, 35.0], [13.5, 35.0], [13.6, 35.0], [13.7, 35.0], [13.8, 36.0], [13.9, 36.0], [14.0, 36.0], [14.1, 36.0], [14.2, 36.0], [14.3, 36.0], [14.4, 36.0], [14.5, 37.0], [14.6, 37.0], [14.7, 37.0], [14.8, 37.0], [14.9, 37.0], [15.0, 37.0], [15.1, 37.0], [15.2, 37.0], [15.3, 37.0], [15.4, 37.0], [15.5, 37.0], [15.6, 38.0], [15.7, 38.0], [15.8, 38.0], [15.9, 38.0], [16.0, 38.0], [16.1, 38.0], [16.2, 38.0], [16.3, 38.0], [16.4, 38.0], [16.5, 38.0], [16.6, 38.0], [16.7, 39.0], [16.8, 39.0], [16.9, 39.0], [17.0, 39.0], [17.1, 39.0], [17.2, 39.0], [17.3, 39.0], [17.4, 39.0], [17.5, 39.0], [17.6, 39.0], [17.7, 40.0], [17.8, 40.0], [17.9, 40.0], [18.0, 40.0], [18.1, 40.0], [18.2, 40.0], [18.3, 40.0], [18.4, 40.0], [18.5, 40.0], [18.6, 40.0], [18.7, 40.0], [18.8, 40.0], [18.9, 41.0], [19.0, 41.0], [19.1, 41.0], [19.2, 41.0], [19.3, 41.0], [19.4, 41.0], [19.5, 41.0], [19.6, 41.0], [19.7, 41.0], [19.8, 41.0], [19.9, 41.0], [20.0, 41.0], [20.1, 42.0], [20.2, 42.0], [20.3, 42.0], [20.4, 42.0], [20.5, 42.0], [20.6, 42.0], [20.7, 42.0], [20.8, 42.0], [20.9, 42.0], [21.0, 42.0], [21.1, 43.0], [21.2, 43.0], [21.3, 43.0], [21.4, 43.0], [21.5, 43.0], [21.6, 43.0], [21.7, 43.0], [21.8, 43.0], [21.9, 43.0], [22.0, 43.0], [22.1, 43.0], [22.2, 44.0], [22.3, 44.0], [22.4, 44.0], [22.5, 44.0], [22.6, 44.0], [22.7, 44.0], [22.8, 44.0], [22.9, 44.0], [23.0, 44.0], [23.1, 44.0], [23.2, 44.0], [23.3, 44.0], [23.4, 45.0], [23.5, 45.0], [23.6, 45.0], [23.7, 45.0], [23.8, 45.0], [23.9, 45.0], [24.0, 45.0], [24.1, 45.0], [24.2, 45.0], [24.3, 45.0], [24.4, 45.0], [24.5, 46.0], [24.6, 46.0], [24.7, 46.0], [24.8, 46.0], [24.9, 46.0], [25.0, 46.0], [25.1, 46.0], [25.2, 46.0], [25.3, 47.0], [25.4, 47.0], [25.5, 47.0], [25.6, 47.0], [25.7, 47.0], [25.8, 48.0], [25.9, 48.0], [26.0, 48.0], [26.1, 48.0], [26.2, 48.0], [26.3, 48.0], [26.4, 48.0], [26.5, 49.0], [26.6, 49.0], [26.7, 49.0], [26.8, 49.0], [26.9, 49.0], [27.0, 49.0], [27.1, 49.0], [27.2, 49.0], [27.3, 50.0], [27.4, 50.0], [27.5, 50.0], [27.6, 50.0], [27.7, 50.0], [27.8, 50.0], [27.9, 51.0], [28.0, 51.0], [28.1, 51.0], [28.2, 51.0], [28.3, 51.0], [28.4, 52.0], [28.5, 52.0], [28.6, 52.0], [28.7, 52.0], [28.8, 52.0], [28.9, 52.0], [29.0, 53.0], [29.1, 53.0], [29.2, 53.0], [29.3, 53.0], [29.4, 54.0], [29.5, 54.0], [29.6, 55.0], [29.7, 55.0], [29.8, 55.0], [29.9, 55.0], [30.0, 56.0], [30.1, 56.0], [30.2, 56.0], [30.3, 56.0], [30.4, 57.0], [30.5, 57.0], [30.6, 58.0], [30.7, 58.0], [30.8, 59.0], [30.9, 59.0], [31.0, 59.0], [31.1, 60.0], [31.2, 60.0], [31.3, 61.0], [31.4, 61.0], [31.5, 62.0], [31.6, 62.0], [31.7, 63.0], [31.8, 64.0], [31.9, 65.0], [32.0, 65.0], [32.1, 66.0], [32.2, 67.0], [32.3, 68.0], [32.4, 69.0], [32.5, 70.0], [32.6, 71.0], [32.7, 71.0], [32.8, 72.0], [32.9, 73.0], [33.0, 74.0], [33.1, 75.0], [33.2, 75.0], [33.3, 75.0], [33.4, 76.0], [33.5, 76.0], [33.6, 77.0], [33.7, 77.0], [33.8, 78.0], [33.9, 78.0], [34.0, 79.0], [34.1, 80.0], [34.2, 80.0], [34.3, 80.0], [34.4, 81.0], [34.5, 81.0], [34.6, 82.0], [34.7, 82.0], [34.8, 83.0], [34.9, 83.0], [35.0, 84.0], [35.1, 84.0], [35.2, 85.0], [35.3, 85.0], [35.4, 86.0], [35.5, 86.0], [35.6, 86.0], [35.7, 87.0], [35.8, 87.0], [35.9, 87.0], [36.0, 87.0], [36.1, 87.0], [36.2, 88.0], [36.3, 88.0], [36.4, 88.0], [36.5, 89.0], [36.6, 89.0], [36.7, 89.0], [36.8, 89.0], [36.9, 90.0], [37.0, 90.0], [37.1, 90.0], [37.2, 90.0], [37.3, 90.0], [37.4, 91.0], [37.5, 91.0], [37.6, 92.0], [37.7, 92.0], [37.8, 92.0], [37.9, 92.0], [38.0, 93.0], [38.1, 93.0], [38.2, 93.0], [38.3, 93.0], [38.4, 94.0], [38.5, 94.0], [38.6, 95.0], [38.7, 96.0], [38.8, 96.0], [38.9, 97.0], [39.0, 98.0], [39.1, 98.0], [39.2, 99.0], [39.3, 99.0], [39.4, 100.0], [39.5, 101.0], [39.6, 102.0], [39.7, 102.0], [39.8, 104.0], [39.9, 104.0], [40.0, 105.0], [40.1, 106.0], [40.2, 109.0], [40.3, 113.0], [40.4, 115.0], [40.5, 117.0], [40.6, 118.0], [40.7, 119.0], [40.8, 121.0], [40.9, 122.0], [41.0, 124.0], [41.1, 125.0], [41.2, 128.0], [41.3, 130.0], [41.4, 133.0], [41.5, 134.0], [41.6, 135.0], [41.7, 136.0], [41.8, 139.0], [41.9, 143.0], [42.0, 151.0], [42.1, 171.0], [42.2, 184.0], [42.3, 197.0], [42.4, 198.0], [42.5, 198.0], [42.6, 198.0], [42.7, 198.0], [42.8, 198.0], [42.9, 199.0], [43.0, 199.0], [43.1, 199.0], [43.2, 199.0], [43.3, 199.0], [43.4, 199.0], [43.5, 199.0], [43.6, 199.0], [43.7, 200.0], [43.8, 200.0], [43.9, 200.0], [44.0, 200.0], [44.1, 200.0], [44.2, 200.0], [44.3, 200.0], [44.4, 200.0], [44.5, 200.0], [44.6, 200.0], [44.7, 200.0], [44.8, 200.0], [44.9, 200.0], [45.0, 201.0], [45.1, 201.0], [45.2, 201.0], [45.3, 201.0], [45.4, 201.0], [45.5, 201.0], [45.6, 201.0], [45.7, 201.0], [45.8, 201.0], [45.9, 201.0], [46.0, 202.0], [46.1, 202.0], [46.2, 202.0], [46.3, 202.0], [46.4, 202.0], [46.5, 202.0], [46.6, 202.0], [46.7, 203.0], [46.8, 203.0], [46.9, 203.0], [47.0, 203.0], [47.1, 203.0], [47.2, 203.0], [47.3, 203.0], [47.4, 204.0], [47.5, 204.0], [47.6, 204.0], [47.7, 204.0], [47.8, 204.0], [47.9, 204.0], [48.0, 205.0], [48.1, 205.0], [48.2, 205.0], [48.3, 205.0], [48.4, 206.0], [48.5, 206.0], [48.6, 206.0], [48.7, 206.0], [48.8, 207.0], [48.9, 207.0], [49.0, 207.0], [49.1, 207.0], [49.2, 207.0], [49.3, 208.0], [49.4, 208.0], [49.5, 208.0], [49.6, 208.0], [49.7, 209.0], [49.8, 209.0], [49.9, 209.0], [50.0, 209.0], [50.1, 209.0], [50.2, 210.0], [50.3, 210.0], [50.4, 210.0], [50.5, 210.0], [50.6, 211.0], [50.7, 211.0], [50.8, 211.0], [50.9, 211.0], [51.0, 211.0], [51.1, 212.0], [51.2, 212.0], [51.3, 212.0], [51.4, 212.0], [51.5, 213.0], [51.6, 213.0], [51.7, 213.0], [51.8, 213.0], [51.9, 213.0], [52.0, 213.0], [52.1, 213.0], [52.2, 214.0], [52.3, 214.0], [52.4, 214.0], [52.5, 214.0], [52.6, 214.0], [52.7, 214.0], [52.8, 214.0], [52.9, 215.0], [53.0, 215.0], [53.1, 215.0], [53.2, 215.0], [53.3, 215.0], [53.4, 215.0], [53.5, 215.0], [53.6, 215.0], [53.7, 216.0], [53.8, 216.0], [53.9, 216.0], [54.0, 216.0], [54.1, 216.0], [54.2, 217.0], [54.3, 217.0], [54.4, 217.0], [54.5, 217.0], [54.6, 217.0], [54.7, 217.0], [54.8, 217.0], [54.9, 217.0], [55.0, 217.0], [55.1, 218.0], [55.2, 218.0], [55.3, 218.0], [55.4, 218.0], [55.5, 218.0], [55.6, 218.0], [55.7, 219.0], [55.8, 219.0], [55.9, 219.0], [56.0, 219.0], [56.1, 219.0], [56.2, 219.0], [56.3, 219.0], [56.4, 220.0], [56.5, 220.0], [56.6, 220.0], [56.7, 220.0], [56.8, 220.0], [56.9, 220.0], [57.0, 220.0], [57.1, 220.0], [57.2, 220.0], [57.3, 221.0], [57.4, 221.0], [57.5, 221.0], [57.6, 221.0], [57.7, 221.0], [57.8, 221.0], [57.9, 221.0], [58.0, 221.0], [58.1, 222.0], [58.2, 222.0], [58.3, 222.0], [58.4, 222.0], [58.5, 222.0], [58.6, 222.0], [58.7, 222.0], [58.8, 222.0], [58.9, 222.0], [59.0, 222.0], [59.1, 222.0], [59.2, 223.0], [59.3, 223.0], [59.4, 223.0], [59.5, 223.0], [59.6, 223.0], [59.7, 223.0], [59.8, 223.0], [59.9, 224.0], [60.0, 224.0], [60.1, 224.0], [60.2, 224.0], [60.3, 224.0], [60.4, 224.0], [60.5, 224.0], [60.6, 224.0], [60.7, 224.0], [60.8, 224.0], [60.9, 224.0], [61.0, 225.0], [61.1, 225.0], [61.2, 225.0], [61.3, 225.0], [61.4, 225.0], [61.5, 225.0], [61.6, 225.0], [61.7, 225.0], [61.8, 225.0], [61.9, 225.0], [62.0, 225.0], [62.1, 226.0], [62.2, 226.0], [62.3, 226.0], [62.4, 226.0], [62.5, 226.0], [62.6, 226.0], [62.7, 226.0], [62.8, 226.0], [62.9, 227.0], [63.0, 227.0], [63.1, 227.0], [63.2, 227.0], [63.3, 227.0], [63.4, 228.0], [63.5, 228.0], [63.6, 228.0], [63.7, 228.0], [63.8, 228.0], [63.9, 228.0], [64.0, 228.0], [64.1, 228.0], [64.2, 229.0], [64.3, 229.0], [64.4, 229.0], [64.5, 229.0], [64.6, 229.0], [64.7, 230.0], [64.8, 230.0], [64.9, 230.0], [65.0, 230.0], [65.1, 230.0], [65.2, 231.0], [65.3, 231.0], [65.4, 231.0], [65.5, 231.0], [65.6, 231.0], [65.7, 232.0], [65.8, 232.0], [65.9, 232.0], [66.0, 232.0], [66.1, 233.0], [66.2, 233.0], [66.3, 233.0], [66.4, 233.0], [66.5, 233.0], [66.6, 233.0], [66.7, 234.0], [66.8, 234.0], [66.9, 235.0], [67.0, 235.0], [67.1, 235.0], [67.2, 236.0], [67.3, 236.0], [67.4, 237.0], [67.5, 237.0], [67.6, 238.0], [67.7, 238.0], [67.8, 239.0], [67.9, 239.0], [68.0, 239.0], [68.1, 240.0], [68.2, 240.0], [68.3, 241.0], [68.4, 241.0], [68.5, 242.0], [68.6, 242.0], [68.7, 243.0], [68.8, 243.0], [68.9, 244.0], [69.0, 245.0], [69.1, 246.0], [69.2, 247.0], [69.3, 248.0], [69.4, 249.0], [69.5, 250.0], [69.6, 251.0], [69.7, 252.0], [69.8, 252.0], [69.9, 253.0], [70.0, 254.0], [70.1, 254.0], [70.2, 255.0], [70.3, 255.0], [70.4, 256.0], [70.5, 256.0], [70.6, 257.0], [70.7, 258.0], [70.8, 258.0], [70.9, 259.0], [71.0, 259.0], [71.1, 260.0], [71.2, 260.0], [71.3, 261.0], [71.4, 261.0], [71.5, 262.0], [71.6, 262.0], [71.7, 263.0], [71.8, 264.0], [71.9, 264.0], [72.0, 265.0], [72.1, 265.0], [72.2, 266.0], [72.3, 266.0], [72.4, 266.0], [72.5, 267.0], [72.6, 267.0], [72.7, 268.0], [72.8, 268.0], [72.9, 268.0], [73.0, 269.0], [73.1, 269.0], [73.2, 269.0], [73.3, 270.0], [73.4, 270.0], [73.5, 270.0], [73.6, 270.0], [73.7, 271.0], [73.8, 271.0], [73.9, 271.0], [74.0, 272.0], [74.1, 272.0], [74.2, 272.0], [74.3, 273.0], [74.4, 273.0], [74.5, 273.0], [74.6, 274.0], [74.7, 274.0], [74.8, 275.0], [74.9, 275.0], [75.0, 276.0], [75.1, 277.0], [75.2, 278.0], [75.3, 279.0], [75.4, 279.0], [75.5, 280.0], [75.6, 281.0], [75.7, 282.0], [75.8, 284.0], [75.9, 285.0], [76.0, 287.0], [76.1, 290.0], [76.2, 293.0], [76.3, 296.0], [76.4, 298.0], [76.5, 299.0], [76.6, 301.0], [76.7, 302.0], [76.8, 303.0], [76.9, 304.0], [77.0, 305.0], [77.1, 305.0], [77.2, 306.0], [77.3, 307.0], [77.4, 307.0], [77.5, 308.0], [77.6, 308.0], [77.7, 309.0], [77.8, 309.0], [77.9, 309.0], [78.0, 310.0], [78.1, 310.0], [78.2, 310.0], [78.3, 311.0], [78.4, 311.0], [78.5, 311.0], [78.6, 311.0], [78.7, 311.0], [78.8, 312.0], [78.9, 312.0], [79.0, 312.0], [79.1, 312.0], [79.2, 312.0], [79.3, 312.0], [79.4, 312.0], [79.5, 313.0], [79.6, 313.0], [79.7, 313.0], [79.8, 313.0], [79.9, 313.0], [80.0, 313.0], [80.1, 313.0], [80.2, 314.0], [80.3, 314.0], [80.4, 314.0], [80.5, 314.0], [80.6, 314.0], [80.7, 314.0], [80.8, 314.0], [80.9, 314.0], [81.0, 315.0], [81.1, 315.0], [81.2, 315.0], [81.3, 315.0], [81.4, 315.0], [81.5, 315.0], [81.6, 315.0], [81.7, 315.0], [81.8, 315.0], [81.9, 315.0], [82.0, 316.0], [82.1, 316.0], [82.2, 316.0], [82.3, 316.0], [82.4, 316.0], [82.5, 316.0], [82.6, 316.0], [82.7, 317.0], [82.8, 317.0], [82.9, 317.0], [83.0, 317.0], [83.1, 317.0], [83.2, 317.0], [83.3, 317.0], [83.4, 317.0], [83.5, 318.0], [83.6, 318.0], [83.7, 318.0], [83.8, 318.0], [83.9, 318.0], [84.0, 318.0], [84.1, 318.0], [84.2, 318.0], [84.3, 318.0], [84.4, 318.0], [84.5, 318.0], [84.6, 319.0], [84.7, 319.0], [84.8, 319.0], [84.9, 319.0], [85.0, 319.0], [85.1, 319.0], [85.2, 319.0], [85.3, 320.0], [85.4, 320.0], [85.5, 320.0], [85.6, 320.0], [85.7, 320.0], [85.8, 320.0], [85.9, 320.0], [86.0, 320.0], [86.1, 320.0], [86.2, 321.0], [86.3, 321.0], [86.4, 321.0], [86.5, 321.0], [86.6, 321.0], [86.7, 321.0], [86.8, 321.0], [86.9, 321.0], [87.0, 322.0], [87.1, 322.0], [87.2, 322.0], [87.3, 322.0], [87.4, 322.0], [87.5, 322.0], [87.6, 322.0], [87.7, 322.0], [87.8, 322.0], [87.9, 323.0], [88.0, 323.0], [88.1, 323.0], [88.2, 323.0], [88.3, 323.0], [88.4, 323.0], [88.5, 324.0], [88.6, 324.0], [88.7, 324.0], [88.8, 324.0], [88.9, 324.0], [89.0, 325.0], [89.1, 325.0], [89.2, 325.0], [89.3, 325.0], [89.4, 326.0], [89.5, 326.0], [89.6, 326.0], [89.7, 327.0], [89.8, 327.0], [89.9, 327.0], [90.0, 327.0], [90.1, 328.0], [90.2, 328.0], [90.3, 329.0], [90.4, 329.0], [90.5, 329.0], [90.6, 330.0], [90.7, 330.0], [90.8, 331.0], [90.9, 332.0], [91.0, 332.0], [91.1, 333.0], [91.2, 334.0], [91.3, 336.0], [91.4, 336.0], [91.5, 338.0], [91.6, 339.0], [91.7, 340.0], [91.8, 340.0], [91.9, 341.0], [92.0, 342.0], [92.1, 343.0], [92.2, 344.0], [92.3, 344.0], [92.4, 345.0], [92.5, 345.0], [92.6, 345.0], [92.7, 345.0], [92.8, 346.0], [92.9, 346.0], [93.0, 347.0], [93.1, 348.0], [93.2, 348.0], [93.3, 349.0], [93.4, 349.0], [93.5, 350.0], [93.6, 351.0], [93.7, 351.0], [93.8, 352.0], [93.9, 352.0], [94.0, 352.0], [94.1, 353.0], [94.2, 353.0], [94.3, 354.0], [94.4, 354.0], [94.5, 355.0], [94.6, 355.0], [94.7, 355.0], [94.8, 356.0], [94.9, 357.0], [95.0, 358.0], [95.1, 358.0], [95.2, 359.0], [95.3, 359.0], [95.4, 360.0], [95.5, 360.0], [95.6, 361.0], [95.7, 362.0], [95.8, 362.0], [95.9, 363.0], [96.0, 365.0], [96.1, 365.0], [96.2, 366.0], [96.3, 368.0], [96.4, 369.0], [96.5, 371.0], [96.6, 373.0], [96.7, 376.0], [96.8, 380.0], [96.9, 384.0], [97.0, 390.0], [97.1, 396.0], [97.2, 400.0], [97.3, 403.0], [97.4, 408.0], [97.5, 412.0], [97.6, 416.0], [97.7, 422.0], [97.8, 436.0], [97.9, 440.0], [98.0, 443.0], [98.1, 446.0], [98.2, 452.0], [98.3, 456.0], [98.4, 471.0], [98.5, 490.0], [98.6, 498.0], [98.7, 510.0], [98.8, 531.0], [98.9, 540.0], [99.0, 549.0], [99.1, 570.0], [99.2, 585.0], [99.3, 594.0], [99.4, 627.0], [99.5, 637.0], [99.6, 708.0], [99.7, 831.0], [99.8, 976.0], [99.9, 1362.0]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 3828.0, "series": [{"data": [[0.0, 3828.0], [600.0, 28.0], [700.0, 6.0], [800.0, 10.0], [200.0, 3198.0], [900.0, 4.0], [1000.0, 3.0], [1100.0, 2.0], [300.0, 2013.0], [1200.0, 2.0], [1300.0, 7.0], [1400.0, 3.0], [100.0, 428.0], [400.0, 138.0], [1600.0, 1.0], [1700.0, 1.0], [500.0, 68.0]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1700.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 2.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 9387.0, "series": [{"data": [[0.0, 9387.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 133.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 2.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [[3.0, 218.0]], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 3.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 2.9177057356608445, "minX": 1.79753046E12, "maxY": 3.0, "series": [{"data": [[1.79753064E12, 3.0], [1.79753082E12, 3.0], [1.79753052E12, 3.0], [1.797531E12, 3.0], [1.7975307E12, 3.0], [1.79753088E12, 3.0], [1.79753058E12, 3.0], [1.79753106E12, 2.9962049335863377], [1.79753076E12, 3.0], [1.79753046E12, 2.9177057356608445], [1.79753094E12, 3.0]], "isOverall": false, "label": "Endurance", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79753106E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 21600000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 131.59999999999994, "minX": 1.0, "maxY": 341.2, "series": [{"data": [[1.0, 341.2], [2.0, 131.59999999999994], [3.0, 184.11029866117343]], "isOverall": false, "label": "HTTP Request", "isController": false}, {"data": [[2.9964065708418715, 184.05616016427044]], "isOverall": false, "label": "HTTP Request-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 3.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 1169.3, "minX": 1.79753046E12, "maxY": 456383.18333333335, "series": [{"data": [[1.79753064E12, 387479.3333333333], [1.79753082E12, 376596.86666666664], [1.79753052E12, 456383.18333333335], [1.797531E12, 326382.86666666664], [1.7975307E12, 375788.7], [1.79753088E12, 318027.2833333333], [1.79753058E12, 434201.51666666666], [1.79753106E12, 205944.01666666666], [1.79753076E12, 384738.26666666666], [1.79753046E12, 152831.81666666668], [1.79753094E12, 331955.86666666664]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79753064E12, 2890.483333333333], [1.79753082E12, 2824.7], [1.79753052E12, 3676.2], [1.797531E12, 2437.1833333333334], [1.7975307E12, 2814.8166666666666], [1.79753088E12, 2385.45], [1.79753058E12, 3424.1833333333334], [1.79753106E12, 1544.25], [1.79753076E12, 2869.983333333333], [1.79753046E12, 1169.3], [1.79753094E12, 2479.6666666666665]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79753106E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 21600000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 141.87531172069828, "minX": 1.79753046E12, "maxY": 224.16698292220119, "series": [{"data": [[1.79753064E12, 181.6204453441296], [1.79753082E12, 186.35684647302907], [1.79753052E12, 143.07722929936293], [1.797531E12, 215.9039615846338], [1.7975307E12, 186.93028095733627], [1.79753088E12, 220.78132678132675], [1.79753058E12, 153.83219178082194], [1.79753106E12, 224.16698292220119], [1.79753076E12, 183.46483180428132], [1.79753046E12, 141.87531172069828], [1.79753094E12, 212.54545454545436]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79753106E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 21600000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 130.7007481296757, "minX": 1.79753046E12, "maxY": 214.144212523719, "series": [{"data": [[1.79753064E12, 159.01821862348186], [1.79753082E12, 173.88278008298735], [1.79753052E12, 132.3702229299367], [1.797531E12, 205.17527010804324], [1.7975307E12, 163.46514047866816], [1.79753088E12, 213.24570024570016], [1.79753058E12, 142.1258561643836], [1.79753106E12, 214.144212523719], [1.79753076E12, 159.81447502548426], [1.79753046E12, 130.7007481296757], [1.79753094E12, 206.28689492325864]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79753106E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 21600000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.11066878980891726, "minX": 1.79753046E12, "maxY": 1.4089775561097246, "series": [{"data": [[1.79753064E12, 0.2540485829959512], [1.79753082E12, 0.30705394190871343], [1.79753052E12, 0.11066878980891726], [1.797531E12, 0.26890756302521013], [1.7975307E12, 0.28824141519250773], [1.79753088E12, 0.29606879606879627], [1.79753058E12, 0.15924657534246553], [1.79753106E12, 0.15559772296015187], [1.79753076E12, 0.2028542303771663], [1.79753046E12, 1.4089775561097246], [1.79753094E12, 0.1936245572609209]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79753106E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 21600000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 11.0, "minX": 1.79753046E12, "maxY": 1735.0, "series": [{"data": [[1.79753064E12, 964.0], [1.79753082E12, 1366.0], [1.79753052E12, 881.0], [1.797531E12, 1473.0], [1.7975307E12, 1049.0], [1.79753088E12, 1362.0], [1.79753058E12, 872.0], [1.79753106E12, 1735.0], [1.79753076E12, 1169.0], [1.79753046E12, 800.0], [1.79753094E12, 1615.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79753064E12, 14.0], [1.79753082E12, 14.0], [1.79753052E12, 12.0], [1.797531E12, 12.0], [1.7975307E12, 16.0], [1.79753088E12, 13.0], [1.79753058E12, 12.0], [1.79753106E12, 14.0], [1.79753076E12, 15.0], [1.79753046E12, 12.0], [1.79753094E12, 11.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79753064E12, 284.0], [1.79753082E12, 329.0], [1.79753052E12, 225.0], [1.797531E12, 356.0], [1.7975307E12, 305.0], [1.79753088E12, 354.0], [1.79753058E12, 248.4000000000001], [1.79753106E12, 360.2], [1.79753076E12, 282.80000000000007], [1.79753046E12, 223.60000000000002], [1.79753094E12, 346.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79753064E12, 538.22], [1.79753082E12, 542.4000000000001], [1.79753052E12, 468.7000000000007], [1.797531E12, 566.4999999999992], [1.7975307E12, 506.7399999999999], [1.79753088E12, 635.85], [1.79753058E12, 443.2099999999998], [1.79753106E12, 632.72], [1.79753076E12, 494.0], [1.79753046E12, 455.83999999999924], [1.79753094E12, 629.2399999999998]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79753064E12, 217.0], [1.79753082E12, 217.5], [1.79753052E12, 199.0], [1.797531E12, 313.0], [1.7975307E12, 220.0], [1.79753088E12, 314.0], [1.79753058E12, 201.0], [1.79753106E12, 310.0], [1.79753076E12, 219.0], [1.79753046E12, 201.0], [1.79753094E12, 312.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79753064E12, 340.0], [1.79753082E12, 356.25], [1.79753052E12, 242.0], [1.797531E12, 366.0], [1.7975307E12, 351.9], [1.79753088E12, 383.25], [1.79753058E12, 270.3499999999999], [1.79753106E12, 395.99999999999983], [1.79753076E12, 323.0], [1.79753046E12, 232.0], [1.79753094E12, 356.0]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79753106E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 21600000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 31.0, "minX": 1.0, "maxY": 1399.0, "series": [{"data": [[2.0, 283.5], [4.0, 316.0], [5.0, 135.0], [6.0, 322.5], [7.0, 337.0], [8.0, 205.0], [9.0, 218.5], [10.0, 315.5], [11.0, 310.0], [12.0, 313.0], [13.0, 306.0], [14.0, 245.5], [15.0, 226.0], [16.0, 221.0], [1.0, 1399.0], [17.0, 217.0], [18.0, 211.0], [19.0, 205.0], [20.0, 202.0], [21.0, 201.0], [22.0, 200.0], [23.0, 198.0], [24.0, 39.0], [25.0, 200.0], [26.0, 31.0], [27.0, 31.5]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[17.0, 200.0], [18.0, 222.0], [19.0, 204.0], [20.0, 200.0], [21.0, 200.0], [22.0, 200.5], [23.0, 200.0], [24.0, 199.0], [25.0, 203.0], [26.0, 200.0], [27.0, 201.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 27.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 16.0, "minX": 1.0, "maxY": 1355.0, "series": [{"data": [[2.0, 273.0], [4.0, 312.5], [5.0, 130.5], [6.0, 321.0], [7.0, 327.0], [8.0, 203.5], [9.0, 211.5], [10.0, 314.5], [11.0, 308.0], [12.0, 312.0], [13.0, 301.0], [14.0, 226.0], [15.0, 224.0], [16.0, 218.0], [1.0, 1355.0], [17.0, 214.0], [18.0, 208.0], [19.0, 203.0], [20.0, 201.0], [21.0, 201.0], [22.0, 200.0], [23.0, 198.0], [24.0, 30.0], [25.0, 200.0], [26.0, 16.0], [27.0, 23.5]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[17.0, 200.0], [18.0, 222.0], [19.0, 203.5], [20.0, 200.0], [21.0, 200.0], [22.0, 200.5], [23.0, 200.0], [24.0, 199.0], [25.0, 203.0], [26.0, 200.0], [27.0, 201.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 27.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 6.733333333333333, "minX": 1.79753046E12, "maxY": 20.933333333333334, "series": [{"data": [[1.79753064E12, 16.466666666666665], [1.79753082E12, 16.066666666666666], [1.79753052E12, 20.933333333333334], [1.797531E12, 13.883333333333333], [1.7975307E12, 16.016666666666666], [1.79753088E12, 13.566666666666666], [1.79753058E12, 19.466666666666665], [1.79753106E12, 8.733333333333333], [1.79753076E12, 16.35], [1.79753046E12, 6.733333333333333], [1.79753094E12, 14.116666666666667]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79753106E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 21600000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 0.016666666666666666, "minX": 1.79753046E12, "maxY": 16.4, "series": [{"data": [[1.79753064E12, 14.116666666666667], [1.79753082E12, 13.766666666666667], [1.79753052E12, 16.4], [1.797531E12, 11.9], [1.7975307E12, 13.733333333333333], [1.79753088E12, 11.633333333333333], [1.79753058E12, 15.7], [1.79753106E12, 7.516666666666667], [1.79753076E12, 14.016666666666667], [1.79753046E12, 5.5], [1.79753094E12, 12.1]], "isOverall": false, "label": "200", "isController": false}, {"data": [[1.79753064E12, 2.35], [1.79753082E12, 2.3], [1.79753052E12, 2.466666666666667], [1.797531E12, 1.9833333333333334], [1.7975307E12, 2.283333333333333], [1.79753088E12, 1.9333333333333333], [1.79753058E12, 2.5], [1.79753106E12, 1.2666666666666666], [1.79753076E12, 2.3333333333333335], [1.79753046E12, 0.8833333333333333], [1.79753094E12, 2.0166666666666666]], "isOverall": false, "label": "201", "isController": false}, {"data": [[1.79753052E12, 2.066666666666667], [1.79753058E12, 1.25], [1.79753046E12, 0.3]], "isOverall": false, "label": "429", "isController": false}, {"data": [[1.79753058E12, 0.016666666666666666]], "isOverall": false, "label": "Non HTTP response code: java.net.SocketException", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79753106E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 21600000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 0.3, "minX": 1.79753046E12, "maxY": 18.866666666666667, "series": [{"data": [[1.79753064E12, 16.466666666666665], [1.79753082E12, 16.066666666666666], [1.79753052E12, 18.866666666666667], [1.797531E12, 13.883333333333333], [1.7975307E12, 16.016666666666666], [1.79753088E12, 13.566666666666666], [1.79753058E12, 18.2], [1.79753106E12, 8.783333333333333], [1.79753076E12, 16.35], [1.79753046E12, 6.383333333333334], [1.79753094E12, 14.116666666666667]], "isOverall": false, "label": "HTTP Request-success", "isController": false}, {"data": [[1.79753052E12, 2.066666666666667], [1.79753058E12, 1.2666666666666666], [1.79753046E12, 0.3]], "isOverall": false, "label": "HTTP Request-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79753106E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 21600000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 0.3, "minX": 1.79753046E12, "maxY": 18.866666666666667, "series": [{"data": [[1.79753064E12, 16.466666666666665], [1.79753082E12, 16.066666666666666], [1.79753052E12, 18.866666666666667], [1.797531E12, 13.883333333333333], [1.7975307E12, 16.016666666666666], [1.79753088E12, 13.566666666666666], [1.79753058E12, 18.2], [1.79753106E12, 8.783333333333333], [1.79753076E12, 16.35], [1.79753046E12, 6.383333333333334], [1.79753094E12, 14.116666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [[1.79753052E12, 2.066666666666667], [1.79753058E12, 1.2666666666666666], [1.79753046E12, 0.3]], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79753106E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 21600000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

