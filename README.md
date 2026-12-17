
# API Performance Testing with Apache JMeter

A practical API performance testing project using **Apache JMeter 5.6.3** and the [DummyJSON public REST API](https://dummyjson.com/).

This project covers five performance testing scenarios: Baseline, Load, Stress, Spike, and Endurance Testing. The objective is to evaluate API response times, throughput, error rates, and performance behavior under different traffic conditions.

## Project Overview

| Item | Details |
|---|---|
| Project | API Performance Testing |
| Testing Tool | Apache JMeter 5.6.3 |
| API | DummyJSON |
| Protocol | HTTP / REST API |
| Test Scenarios | Baseline, Load, Stress, Spike, Endurance |
| Report Format | JMeter HTML Dashboard |
| Result Format | JTL |

## Tools and Technologies

- Apache JMeter 5.6.3
- DummyJSON REST API
- HTTP Request Sampler
- JMeter Thread Groups
- JTL Result Files
- HTML Dashboard Reports

## Test Scenarios

| Test Type | Objective |
|---|---|
| Baseline Testing | Establish normal API performance under baseline conditions. |
| Load Testing | Observe API behavior under expected traffic. |
| Stress Testing | Evaluate API behavior under increased traffic. |
| Spike Testing | Observe the API's response to sudden traffic increases. |
| Endurance Testing | Monitor API behavior during sustained traffic. |

## Test Results Summary

| Metric | Baseline | Load | Stress | Spike | Endurance |
|---|---:|---:|---:|---:|---:|
| Total Requests | 435 | 5,580 | 5,752 | 2,241 | 9,740 |
| Failed Requests | 0 | 1,387 | 2,076 | 876 | 218 |
| Failure Rate | 0% | 24.86% | 36.09% | 39.09% | 2.24% |
| Average Response Time | — | — | 193.08 ms | 129.82 ms | 184.06 ms |
| Throughput | — | — | 47.80/sec | 12.78/sec | 16.23/sec |
| APDEX | 0.994 | 0.747 | 0.632 | 0.606 | 0.971 |

*Note: Dashes indicate metrics not included in the available dashboard details. Results were collected under different test configurations and should not be treated as a controlled performance comparison.*

## Test Report Screenshots

### 1. Baseline Test

The baseline test established a reference point for API performance under normal test conditions.

![Baseline Test Report](report-screenshot/baseline.png)

### 2. Load Test

The load test evaluated API behavior under increased traffic. HTTP 429 responses were observed.

![Load Test Report](report-screenshot/load.png)

### 3. Stress Test

The stress test evaluated API behavior under higher traffic levels.

![Stress Test Report](report-screenshot/stress.png)

### 4. Spike Test

The spike test examined API behavior during a sudden increase in traffic.

![Spike Test Report](report-screenshot/spike.png)

### 5. Endurance Test

The endurance test monitored API behavior during sustained traffic.

![Endurance Test Report](report-screenshot/endurance.png)

## Key Findings

1. The baseline test achieved a 100% success rate.
2. Load, stress, and spike tests experienced significant HTTP 429 (Too Many Requests) errors.
3. The endurance test recorded a lower failure rate than the other higher-traffic scenarios.
4. Response times and throughput varied across test scenarios.
5. Public API rate limiting was a major factor affecting the results.

## Error Analysis

The main error observed during testing was:

| HTTP Status | Error | Meaning |
|---|---|---|
| 429 | Too Many Requests | The API rejected requests because its rate limit was reached. |

All recorded failures in the stress and spike tests were HTTP 429 responses. The load test also experienced rate-limit errors.

These results do not establish the actual maximum capacity or breaking point of the API because the public service applies its own request limits.

## Project Structure

```text
dummyjson-jmeter-performance/
│
├── jmeter/
│   ├── baseline.jmx
│   ├── load.jmx
│   ├── stress.jmx
│   ├── spike.jmx
│   └── endurance.jmx
│
├── results/
│   ├── baseline.jtl
│   ├── load.jtl
│   ├── stress.jtl
│   ├── spike.jtl
│   └── endurance.jtl
│
├── reports/
│   ├── baseline-html/
│   ├── load-html/
│   ├── stress-html/
│   ├── spike-html/
│   └── endurance-html/
│
├── report-screenshot/
│   ├── baseline.png
│   ├── load.png
│   ├── stress.png
│   ├── spike.png
│   └── endurance.png
│
└── README.md
```

## How to Run the Tests

### Prerequisites

- Java (a version supported by your JMeter release)
- Apache JMeter 5.6.3
- Git

### Run a Test in Non-GUI Mode

```bash
jmeter -n -t jmeter/baseline.jmx -l results/baseline.jtl
```

### Generate an HTML Dashboard Report

```bash
jmeter -g results/baseline.jtl -o reports/baseline-html
```

Repeat the commands for the other test plans by changing the filenames accordingly.

**Note:** The output report directory must be empty or must not exist before generating a new report.

## Limitations and Future Improvements

- DummyJSON is a shared public API, not a dedicated performance-testing environment.
- API rate limiting affected several test scenarios.
- External network conditions may have influenced response times.
- The results cannot establish the API's actual maximum capacity.
- Future tests should be performed against a controlled local API to obtain more reliable and repeatable performance measurements.

## Conclusion

This project provided hands-on experience with API performance testing using Apache JMeter. I practiced creating different test scenarios, configuring HTTP requests, executing test plans, generating JTL result files, creating HTML dashboard reports, and analyzing response times, throughput, APDEX, and error rates.

It also helped me understand the importance of identifying external limitations, such as API rate limiting, when interpreting performance test results.

## Skills Demonstrated

- API Performance Testing
- Apache JMeter
- Baseline, Load, Stress, Spike, and Endurance Testing
- HTTP Request Testing
- JTL Result Analysis
- HTML Dashboard Report Generation
- Response Time and Throughput Analysis
- APDEX Interpretation
- Error Analysis
- Test Documentation
