"use strict";

const SENSORS = [
  {
    id: "temperature",
    name: "Temperature Sensor",
    examples: "NTC Thermistor, RTD (Pt100), IC Sensor (TMP36 / LM35)",
    category: "thermal",
    categoryLabel: "Thermal",
    quantity: "Temperature (°C / K)",
    signalType: "Analog Voltage or Resistance",
    image: "images/temperature.jpg",
    imageAlt: "Studio photograph of a 3-pin TO-92 temperature sensor IC next to a bead NTC thermistor",
    imageCaption: "Physical hardware: TO-92 IC temperature sensor (left) and NTC thermistor bead (right).",
    shortSummary: "Converts thermal energy into a predictable change in electrical resistance or semiconductor voltage.",
    purpose:
      "Measures ambient, surface, or component temperature so electronic systems can monitor operating conditions, prevent overheating, and regulate thermal loops.",
    operatingPrinciple:
      "NTC thermistors exhibit a drop in electrical resistance as temperature rises due to increased charge-carrier mobility in semiconductor oxides. Silicon IC sensors (such as the TMP36) exploit the temperature-dependent voltage of a p-n junction to output a linear analog voltage proportional to Celsius temperature.",
    applications: [
      "Thermal protection and fan speed control in power supplies, CPUs, and battery packs",
      "HVAC thermostats and smart building climate automation",
      "Temperature compensation for crystal oscillators and precision analog circuits",
      "Industrial process monitoring and cold-chain logistics"
    ],
    characteristics: [
      { label: "Measured Quantity", value: "Thermal energy (temperature)" },
      { label: "Typical Output", value: "Resistance (thermistor/RTD) or linear voltage / I2C (IC)" },
      { label: "Response Behavior", value: "Thermistors are non-linear; IC sensors are factory-linearized" },
      { label: "Key Trade-off", value: "Self-heating from excitation current must be minimized" }
    ],
    eceNote:
      "Passive thermistors are typically placed in a voltage divider or Wheatstone bridge, buffered by an op-amp, and sampled by an ADC. Microcontroller firmware often applies a lookup table or the Steinhart–Hart equation to convert voltage into temperature.",
    tinkercad: {
      native: true,
      badgeText: "Built-in Tinkercad Part",
      partName: "Temperature Sensor [TMP36]",
      simTip:
        "Click Start Simulation, select the TMP36 component on the breadboard, and drag the temperature slider (-40 °C to 125 °C) while watching the Serial Monitor.",
      wiring: [
        { sensorPin: "Pin 1 (Power / Left, flat side facing you)", arduinoPin: "5V", note: "Supply voltage (2.7 V – 5.5 V)" },
        { sensorPin: "Pin 2 (Vout / Center)", arduinoPin: "A0", note: "Analog voltage output (10 mV/°C + 500 mV offset)" },
        { sensorPin: "Pin 3 (GND / Right)", arduinoPin: "GND", note: "Common ground" }
      ],
      arduinoCode: `const int TEMP_PIN = A0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int raw = analogRead(TEMP_PIN);
  float voltage = raw * (5.0 / 1023.0);
  float tempC = (voltage - 0.5) * 100.0; // TMP36: 500 mV at 0 C, 10 mV/C

  Serial.print("Voltage: ");
  Serial.print(voltage, 2);
  Serial.print(" V | Temp: ");
  Serial.print(tempC, 1);
  Serial.println(" C");
  delay(500);
}`
    },
    icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>`
  },
  {
    id: "pressure",
    name: "Pressure Sensor",
    examples: "MEMS Piezoresistive (BMP280 / MPX series)",
    category: "mechanical",
    categoryLabel: "Mechanical",
    quantity: "Gas or Fluid Pressure (Pa / bar)",
    signalType: "Bridge Voltage or Digital (I2C / SPI)",
    image: "images/pressure.jpg",
    imageAlt: "Studio photograph of a blue MEMS barometric pressure sensor breakout PCB with silver metal sensor cap",
    imageCaption: "Physical hardware: MEMS barometric pressure breakout module (BMP280 style).",
    shortSummary: "Detects force per unit area by measuring microscopic deflection of an etched silicon diaphragm.",
    purpose:
      "Quantifies absolute, gauge, or differential pressure in gases and liquids for altitude estimation, fluid monitoring, and pneumatic control.",
    operatingPrinciple:
      "Most modern ECE pressure sensors use a micro-machined silicon diaphragm with diffused piezoresistive strain gauges arranged in a Wheatstone bridge. Applied pressure flexes the diaphragm, changing the electrical resistance of the piezoresistors and producing a differential voltage proportional to pressure.",
    applications: [
      "Barometric altimeters in drones, wearables, and weather stations",
      "Automotive manifold absolute pressure (MAP) and tire-pressure monitoring (TPMS)",
      "Medical ventilators, blood-pressure cuffs, and CPAP machines",
      "Hydraulic and pneumatic industrial control systems"
    ],
    characteristics: [
      { label: "Measured Quantity", value: "Force per unit area (absolute, gauge, or differential)" },
      { label: "Typical Output", value: "mV-level differential bridge voltage or digital I2C/SPI" },
      { label: "Conditioning Need", value: "Instrumentation amplifier needed for raw bridge outputs" },
      { label: "Key Trade-off", value: "Diaphragm sensitivity varies with temperature, requiring compensation" }
    ],
    eceNote:
      "Raw bridge pressure sensors produce millivolt-level signals that require a high-CMRR instrumentation amplifier before ADC conversion. Integrated MEMS modules combine the sensing element, programmable gain amplifier, ADC, and calibration coefficients on one chip.",
    tinkercad: {
      native: false,
      badgeText: "Simulated in Tinkercad",
      partName: "Force Sensor (Contact Pressure) or Potentiometer (Analog Pressure Sim)",
      simTip:
        "Tinkercad does not include a barometric MEMS IC; use the built-in Force Sensor in a 10 kΩ voltage divider to test mechanical pressure thresholds, or a Potentiometer to simulate an analog pressure transducer.",
      wiring: [
        { sensorPin: "Force Sensor Terminal 1", arduinoPin: "5V", note: "Excitation rail" },
        { sensorPin: "Force Sensor Terminal 2", arduinoPin: "A0", note: "Connect same node via 10 kΩ pull-down resistor to GND" },
        { sensorPin: "10 kΩ Resistor (other end)", arduinoPin: "GND", note: "Completes the voltage divider" }
      ],
      arduinoCode: `const int PRESSURE_PIN = A0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int raw = analogRead(PRESSURE_PIN);
  float pressurePct = map(raw, 0, 1023, 0, 100);

  Serial.print("ADC: ");
  Serial.print(raw);
  Serial.print(" | Simulated Pressure: ");
  Serial.print(pressurePct);
  Serial.println(" %");
  delay(300);
}`
    },
    icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 12l4-3"/><path d="M8 16h8"/></svg>`
  },
  {
    id: "light",
    name: "Light Sensor",
    examples: "Photodiode, Phototransistor, LDR (Photoresistor)",
    category: "optical",
    categoryLabel: "Optical",
    quantity: "Illuminance / Optical Power (lux / W/m²)",
    signalType: "Photocurrent, Voltage, or Resistance",
    image: "images/light.jpg",
    imageAlt: "Studio photograph of an orange-red wavy LDR photoresistor beside a clear-dome silicon photodiode",
    imageCaption: "Physical hardware: 5 mm LDR photoresistor (left) and silicon photodiode (right).",
    shortSummary: "Converts incident electromagnetic radiation (visible or infrared light) into an electrical signal.",
    purpose:
      "Measures ambient light intensity or detects modulated optical pulses for display brightness control, optical communication receivers, and safety interlocks.",
    operatingPrinciple:
      "In a photodiode, photons with energy exceeding the semiconductor bandgap create electron-hole pairs in the depletion region, generating a photocurrent proportional to light intensity. In a Light Dependent Resistor (LDR), incident light frees charge carriers in a semiconductor film, decreasing resistance as illumination increases.",
    applications: [
      "Automatic screen brightness adjustment in phones and laptops",
      "Fiber-optic and free-space infrared communication receivers",
      "Streetlight twilight switches and solar-tracking systems",
      "Pulse oximetry (photoplethysmography) and optical encoders"
    ],
    characteristics: [
      { label: "Measured Quantity", value: "Optical irradiance or illuminance" },
      { label: "Typical Output", value: "Microampere photocurrent (photodiode) or variable resistance (LDR)" },
      { label: "Speed", value: "Photodiodes respond in nanoseconds; LDRs are much slower (ms)" },
      { label: "Key Trade-off", value: "Spectral sensitivity varies by material; ambient light can cause interference" }
    ],
    eceNote:
      "Photodiodes are commonly paired with a transimpedance amplifier (TIA)—an op-amp with a feedback resistor—to convert small linear photocurrents into a clean voltage signal for high-speed optical links or ADCs.",
    tinkercad: {
      native: true,
      badgeText: "Built-in Tinkercad Part",
      partName: "Photoresistor (LDR) or Photodiode",
      simTip:
        "Click Start Simulation, select the Photoresistor, and move the dark-to-bright slider to watch the analog reading rise and toggle the built-in LED automatically.",
      wiring: [
        { sensorPin: "Photoresistor Terminal 1", arduinoPin: "5V", note: "Non-polarized; either lead can go to 5V" },
        { sensorPin: "Photoresistor Terminal 2", arduinoPin: "A0", note: "Tie this same node to GND through a 10 kΩ resistor" },
        { sensorPin: "10 kΩ Resistor (other end)", arduinoPin: "GND", note: "Forms voltage divider for A0" }
      ],
      arduinoCode: `const int LDR_PIN = A0;
const int LED_PIN = 13;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int lightVal = analogRead(LDR_PIN);
  // Turn on LED when room becomes dark
  digitalWrite(LED_PIN, lightVal < 400 ? HIGH : LOW);

  Serial.print("Light Level (0-1023): ");
  Serial.println(lightVal);
  delay(250);
}`
    },
    icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`
  },
  {
    id: "proximity",
    name: "Proximity Sensor",
    examples: "Ultrasonic (HC-SR04), IR Reflective, Inductive / Capacitive",
    category: "motion",
    categoryLabel: "Motion & Proximity",
    quantity: "Distance / Object Presence (cm / m)",
    signalType: "Pulse Width (Time-of-Flight) or Digital Switch",
    image: "images/proximity.jpg",
    imageAlt: "Studio photograph of an HC-SR04 ultrasonic distance sensor module with two silver transducers and four header pins",
    imageCaption: "Physical hardware: HC-SR04 ultrasonic distance sensor module (VCC, Trig, Echo, GND).",
    shortSummary: "Detects nearby objects or measures short-range distance without physical contact.",
    purpose:
      "Identifies whether a target is within range or calculates its distance for obstacle avoidance, object counting, and automated machine safety.",
    operatingPrinciple:
      "Ultrasonic proximity sensors emit high-frequency acoustic pulses and measure the round-trip echo time; distance equals half the travel time multiplied by the speed of sound. Infrared proximity sensors measure reflected IR light intensity or time-of-flight, while inductive sensors detect eddy-current losses near metals.",
    applications: [
      "Autonomous robot obstacle avoidance and parking assistance",
      "Smartphone screen shut-off during voice calls",
      "Industrial conveyor belt part counting and end-stop sensing",
      "Liquid level measurement in tanks without contact"
    ],
    characteristics: [
      { label: "Measured Quantity", value: "Presence or target distance without physical contact" },
      { label: "Typical Output", value: "Logic high/low, echo pulse duration, or analog voltage" },
      { label: "Target Dependence", value: "Ultrasonic works on clear objects; inductive detects metals only" },
      { label: "Key Trade-off", value: "Beam angle, soft acoustic absorbers, and ambient IR affect reliability" }
    ],
    eceNote:
      "Microcontrollers interface with ultrasonic modules using GPIO timers to measure echo pulse width with microsecond resolution, while industrial NPN/PNP proximity switches often require level shifting or optocouplers.",
    tinkercad: {
      native: true,
      badgeText: "Built-in Tinkercad Part",
      partName: "Ultrasonic Distance Sensor (HC-SR04 4-pin)",
      simTip:
        "During simulation, click the ultrasonic sensor to reveal a shaded cone and a draggable target dot—drag the dot closer or farther away to test distance readings.",
      wiring: [
        { sensorPin: "VCC", arduinoPin: "5V", note: "Power supply" },
        { sensorPin: "TRIG", arduinoPin: "D9", note: "10 µs trigger pulse from Arduino" },
        { sensorPin: "ECHO", arduinoPin: "D10", note: "Echo pulse width input to Arduino" },
        { sensorPin: "GND", arduinoPin: "GND", note: "Common ground" }
      ],
      arduinoCode: `const int TRIG_PIN = 9;
const int ECHO_PIN = 10;

void setup() {
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  long duration = pulseIn(ECHO_PIN, HIGH);
  float distanceCm = duration * 0.0343 / 2.0;

  Serial.print("Distance: ");
  Serial.print(distanceCm, 1);
  Serial.println(" cm");
  delay(250);
}`
    },
    icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="19" r="1.5"/></svg>`
  },
  {
    id: "humidity",
    name: "Humidity Sensor",
    examples: "Capacitive Hygrometer (DHT22 / SHT3x / BME280)",
    category: "environmental",
    categoryLabel: "Environmental",
    quantity: "Relative Humidity (% RH)",
    signalType: "Digital (I2C / Single-Wire) or Capacitance",
    image: "images/humidity.jpg",
    imageAlt: "Studio photograph of a white DHT22-style digital humidity and temperature sensor with perforated vents and 4 pins",
    imageCaption: "Physical hardware: DHT22 capacitive relative humidity and temperature module.",
    shortSummary: "Measures water vapor concentration in air via dielectric or resistive changes in a hygroscopic film.",
    purpose:
      "Tracks atmospheric moisture levels for environmental monitoring, agricultural automation, HVAC efficiency, and protecting sensitive electronics from condensation.",
    operatingPrinciple:
      "Capacitive humidity sensors use a thin hygroscopic polymer layer sandwiched between two electrodes. As water vapor absorbs into the polymer in equilibrium with ambient air, the dielectric constant of the material increases, raising the sensor's capacitance proportionally to relative humidity.",
    applications: [
      "Weather stations and indoor air quality monitors",
      "Smart agriculture, greenhouses, and grain storage monitoring",
      "Cleanrooms, semiconductor fabs, and server-room condensation prevention",
      "Medical incubators and respiratory humidifiers"
    ],
    characteristics: [
      { label: "Measured Quantity", value: "Relative humidity (% RH), often paired with temperature" },
      { label: "Typical Output", value: "Calibrated I2C/SPI digital data or frequency/capacitance shift" },
      { label: "Response Time", value: "Typically seconds due to moisture diffusion into the polymer" },
      { label: "Key Trade-off", value: "Requires temperature measurement to calculate dew point or absolute humidity" }
    ],
    eceNote:
      "Because measuring picofarad capacitance changes directly is susceptible to parasitic board capacitance, modern humidity sensors integrate a capacitance-to-digital converter and temperature sensor inside a single package.",
    tinkercad: {
      native: false,
      badgeText: "Simulated in Tinkercad",
      partName: "Potentiometer (0–100% RH Sim) or Soil Moisture Sensor",
      simTip:
        "Tinkercad does not include a DHT11/DHT22 air humidity module; use a Potentiometer on A0 to simulate an analog 0–100% RH output (or Tinkercad's Soil Moisture Sensor for substrate wetness projects).",
      wiring: [
        { sensorPin: "Potentiometer Terminal 1", arduinoPin: "5V", note: "Reference voltage" },
        { sensorPin: "Potentiometer Wiper (Center)", arduinoPin: "A0", note: "Simulated humidity voltage (0–5 V)" },
        { sensorPin: "Potentiometer Terminal 2", arduinoPin: "GND", note: "Ground" }
      ],
      arduinoCode: `const int HUMIDITY_SIM_PIN = A0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int raw = analogRead(HUMIDITY_SIM_PIN);
  float relHumidity = map(raw, 0, 1023, 0, 100);

  Serial.print("Simulated Relative Humidity: ");
  Serial.print(relHumidity);
  Serial.println(" % RH");
  delay(500);
}`
    },
    icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`
  },
  {
    id: "motion",
    name: "Motion & Inertial Sensor",
    examples: "PIR Motion Module & MEMS Accelerometer (MPU-6050)",
    category: "motion",
    categoryLabel: "Motion & Proximity",
    quantity: "Occupancy / Acceleration (g) / Tilt",
    signalType: "Logic Trigger (PIR) or I2C / SPI (MEMS)",
    image: "images/motion.jpg",
    imageAlt: "Studio photograph of a PIR motion sensor module with white Fresnel dome next to a blue MPU-6050 accelerometer board",
    imageCaption: "Physical hardware: PIR Fresnel-lens occupancy module (left) and MEMS IMU breakout (right).",
    shortSummary: "Captures physical movement, tilt, vibration, or human body heat displacement.",
    purpose:
      "Enables orientation detection, step counting, vibration diagnostics, and energy-saving occupancy triggers across embedded and IoT devices.",
    operatingPrinciple:
      "A MEMS accelerometer suspends a microscopic proof mass on silicon springs between fixed capacitor plates; acceleration deflects the mass, altering differential capacitance. By contrast, a Passive Infrared (PIR) sensor uses pyroelectric crystal elements behind a Fresnel lens to detect rapid changes in infrared thermal radiation when a warm body moves across zones.",
    applications: [
      "Smartphone screen auto-rotation, pedometers, and gaming controllers",
      "Quadcopter flight stabilization and robotics dead-reckoning (with gyroscopes)",
      "Predictive maintenance via motor and bearing vibration analysis",
      "Automatic security lighting and smart-home occupancy detection (PIR)"
    ],
    characteristics: [
      { label: "Measured Quantity", value: "Linear acceleration / gravity vector (MEMS) or IR heat shift (PIR)" },
      { label: "Typical Output", value: "16-bit I2C/SPI triaxial data (MEMS) or digital pulse (PIR)" },
      { label: "Power Profile", value: "Low-power sleep and wake-on-motion interrupts supported in MEMS ICs" },
      { label: "Key Trade-off", value: "Accelerometers suffer noise/drift when double-integrated for position" }
    ],
    eceNote:
      "ECE designs frequently combine a 3-axis accelerometer and 3-axis gyroscope into an Inertial Measurement Unit (IMU), applying sensor fusion algorithms such as complementary or Kalman filters on an MCU.",
    tinkercad: {
      native: true,
      badgeText: "Built-in Tinkercad Part",
      partName: "PIR Sensor (and Tilt Sensor for orientation)",
      simTip:
        "During simulation, click the PIR Sensor and move the virtual target object inside the detection cone—the Signal pin switches HIGH when motion is simulated.",
      wiring: [
        { sensorPin: "Power (VCC)", arduinoPin: "5V", note: "Supply rail" },
        { sensorPin: "Signal (OUT)", arduinoPin: "D2", note: "Digital HIGH when motion is detected" },
        { sensorPin: "Ground (GND)", arduinoPin: "GND", note: "Common ground" }
      ],
      arduinoCode: `const int PIR_PIN = 2;
const int LED_PIN = 13;

void setup() {
  pinMode(PIR_PIN, INPUT);
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int motion = digitalRead(PIR_PIN);
  digitalWrite(LED_PIN, motion);

  if (motion == HIGH) {
    Serial.println("Motion detected!");
  } else {
    Serial.println("No motion");
  }
  delay(250);
}`
    },
    icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4"/><circle cx="12" cy="12" r="3"/></svg>`
  },
  {
    id: "hall-effect",
    name: "Magnetic Field Sensor",
    examples: "Hall-Effect Sensor (A3144 / DRV5055)",
    category: "electromagnetic",
    categoryLabel: "Magnetic & Chemical",
    quantity: "Magnetic Flux Density (mT / Gauss)",
    signalType: "Analog Voltage or Open-Collector Switch",
    image: "images/hall-effect.jpg",
    imageAlt: "Studio photograph of a 3-pin black TO-92 Hall-effect sensor beside a shiny neodymium disc magnet",
    imageCaption: "Physical hardware: 3-pin TO-92 Hall-effect switch (A3144) and neodymium disc magnet.",
    shortSummary: "Senses magnetic fields using the Lorentz force acting on moving charge carriers in a conductor.",
    purpose:
      "Measures motor rotor position, rotational speed, non-contact current flow, and lid/door closure without mechanical wear.",
    operatingPrinciple:
      "When a steady bias current flows through a thin semiconductor strip and a magnetic field is applied perpendicular to the current, the Lorentz force deflects charge carriers toward one side of the strip. This separation of charge establishes a measurable transverse voltage—the Hall voltage—proportional to the magnetic flux density.",
    applications: [
      "Brushless DC (BLDC) motor commutation and wheel speed tachometers (ABS)",
      "Non-contact DC/AC current sensing around PCB traces or busbars",
      "Laptop lid-close detection and smart meter tamper alerts",
      "Rotary angle encoders using diametrically magnetized magnets"
    ],
    characteristics: [
      { label: "Measured Quantity", value: "Magnetic flux density perpendicular to sensing face" },
      { label: "Typical Output", value: "Ratiometric analog voltage or digital Schmitt-trigger switch" },
      { label: "Durability", value: "Solid-state and immune to dust, oil, and mechanical contact wear" },
      { label: "Key Trade-off", value: "Sensitive to external stray magnetic fields and magnet alignment" }
    ],
    eceNote:
      "Digital Hall switches typically feature an open-collector or open-drain output requiring a pull-up resistor to the microcontroller's logic voltage, along with built-in hysteresis to prevent output chatter.",
    tinkercad: {
      native: false,
      badgeText: "Simulated in Tinkercad",
      partName: "Pushbutton / Slide Switch (Hall Switch Sim) or Potentiometer (Linear Hall)",
      simTip:
        "Tinkercad does not include a Hall-effect IC; simulate an open-collector Hall switch with a Pushbutton wired to D2 using INPUT_PULLUP (pressing simulates a magnet passing the sensor).",
      wiring: [
        { sensorPin: "Switch Terminal 1a (Simulates Hall OUT)", arduinoPin: "D2", note: "Configured with internal INPUT_PULLUP" },
        { sensorPin: "Switch Terminal 2a (Simulates Hall GND)", arduinoPin: "GND", note: "Pulls D2 LOW when magnet is present" }
      ],
      arduinoCode: `const int HALL_SIM_PIN = 2;
const int LED_PIN = 13;

void setup() {
  pinMode(HALL_SIM_PIN, INPUT_PULLUP);
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  // Active LOW mimics an open-collector Hall switch
  bool magnetPresent = (digitalRead(HALL_SIM_PIN) == LOW);
  digitalWrite(LED_PIN, magnetPresent ? HIGH : LOW);

  Serial.println(magnetPresent ? "Magnetic field detected!" : "No magnet");
  delay(200);
}`
    },
    icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3v7a6 6 0 0 0 12 0V3"/><path d="M6 7h3M15 7h3"/></svg>`
  },
  {
    id: "gas",
    name: "Gas & Air Quality Sensor",
    examples: "Metal-Oxide Semiconductor (MQ-2 / SGP30)",
    category: "electromagnetic",
    categoryLabel: "Magnetic & Chemical",
    quantity: "Gas Concentration (ppm / VOC index)",
    signalType: "Analog Voltage (Load Resistor) or I2C",
    image: "images/gas.jpg",
    imageAlt: "Studio photograph of an MQ-2 metal-oxide gas sensor module with stainless wire mesh head and blue PCB",
    imageCaption: "Physical hardware: MQ-2 metal-oxide gas sensor module with mesh flame arrestor.",
    shortSummary: "Detects target gases or volatile organic compounds through surface chemical reactions.",
    purpose:
      "Monitors indoor air quality, detects hazardous gas leaks (such as CO, methane, or LPG), and triggers ventilation or safety alarms.",
    operatingPrinciple:
      "In a Metal-Oxide Semiconductor (MOS) gas sensor, a heated sensing layer (commonly tin dioxide, SnO2) adsorbs oxygen on its surface, trapping free electrons and raising resistance. When reducing gases interact with the heated surface, trapped electrons are released back into the semiconductor, lowering resistance in proportion to gas concentration.",
    applications: [
      "Domestic smoke, LPG, and carbon monoxide leak alarms",
      "Indoor air quality (IAQ) monitors for VOCs and ventilation control",
      "Industrial chemical plant safety monitoring",
      "Breathalyzers and environmental sensor nodes"
    ],
    characteristics: [
      { label: "Measured Quantity", value: "Target gas concentration or aggregate VOC levels" },
      { label: "Typical Output", value: "Load-resistor analog voltage (MQ series) or calibrated I2C" },
      { label: "Power Requirement", value: "Internal micro-heater draws noticeable current (tens to hundreds of mW)" },
      { label: "Key Trade-off", value: "Cross-sensitivity to humidity, temperature, and non-target gases" }
    ],
    eceNote:
      "Simple MOS modules require a regulated heater supply and a load resistor sized to match the sensor's baseline resistance, plus a warm-up period before ADC readings stabilize.",
    tinkercad: {
      native: true,
      badgeText: "Built-in Tinkercad Part",
      partName: "Gas Sensor (6-pin MQ-style module)",
      simTip:
        "During simulation, click the Gas Sensor to spawn a movable smoke cloud—drag the smoke cloud closer to the sensor head to increase the analog gas reading.",
      wiring: [
        { sensorPin: "Top pins (A1, H1, A2)", arduinoPin: "5V", note: "Tie all three top pins to 5V" },
        { sensorPin: "Bottom center (H2)", arduinoPin: "GND", note: "Heater ground" },
        { sensorPin: "Bottom side (B1)", arduinoPin: "A0", note: "Also connect B1 through a 10 kΩ–20 kΩ load resistor to GND" }
      ],
      arduinoCode: `const int GAS_PIN = A0;
const int ALARM_LED = 13;

void setup() {
  pinMode(ALARM_LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int gasLevel = analogRead(GAS_PIN);
  digitalWrite(ALARM_LED, gasLevel > 350 ? HIGH : LOW);

  Serial.print("Gas ADC Reading: ");
  Serial.println(gasLevel);
  delay(300);
}`
    },
    icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 16h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7.73 6.5 4.5 4.5 0 0 0 8 16z"/><path d="M4 20h12M6 20v-1"/></svg>`
  },
  {
    id: "strain-gauge",
    name: "Strain Gauge & Load Cell",
    examples: "Metallic Foil Strain Gauge (HX711 Load Cell)",
    category: "mechanical",
    categoryLabel: "Mechanical",
    quantity: "Mechanical Strain / Weight (με / kg)",
    signalType: "Microvolt–Millivolt Bridge Output",
    image: "images/strain-gauge.jpg",
    imageAlt: "Studio photograph of an aluminum bar load cell with strain gauge wiring beside a copper-foil strain gauge",
    imageCaption: "Physical hardware: Aluminum strain-gauge load cell and copper-foil gauge element.",
    shortSummary: "Measures tiny mechanical deformation by detecting resistance changes in a stretched metallic foil.",
    purpose:
      "Quantifies weight, torque, structural stress, and mechanical load in scales, robotics, and civil/aerospace testing.",
    operatingPrinciple:
      "A metallic foil grid bonded to an elastic beam stretches or compresses under load. Stretching increases conductor length and decreases cross-sectional area, raising electrical resistance according to the material's gauge factor. Because resistance changes are tiny, gauges are wired in a Wheatstone bridge to isolate the strain signal and cancel thermal expansion.",
    applications: [
      "Digital weighing scales and industrial hopper load monitoring",
      "Force-feedback grippers and torque sensing in robotic arms",
      "Structural health monitoring on bridges, aircraft wings, and wind turbines",
      "Material tensile and fatigue testing in engineering labs"
    ],
    characteristics: [
      { label: "Measured Quantity", value: "Relative mechanical deformation (strain) or force/weight" },
      { label: "Typical Output", value: "Very small differential bridge voltage (mV/V sensitivity)" },
      { label: "Conditioning Need", value: "High-gain low-noise differential amplifier + 24-bit ADC (e.g., HX711)" },
      { label: "Key Trade-off", value: "Requires careful mechanical bonding and temperature-compensated bridge wiring" }
    ],
    eceNote:
      "Full-bridge load cells paired with dedicated bridge-ADC chips (like a 24-bit sigma-delta ADC with programmable gain) give students a textbook demonstration of Wheatstone bridges, common-mode rejection, and digital filtering.",
    tinkercad: {
      native: false,
      badgeText: "Simulated in Tinkercad",
      partName: "Flex Sensor (Beam Strain) or Force Sensor (Weight/Load)",
      simTip:
        "Tinkercad includes both Flex Sensor (bends like a strained beam) and Force Sensor (weight on a pad). Wire either with a 10 kΩ pull-down resistor to A0 and drag the bend/force slider during simulation.",
      wiring: [
        { sensorPin: "Flex / Force Sensor Pin 1", arduinoPin: "5V", note: "Excitation rail" },
        { sensorPin: "Flex / Force Sensor Pin 2", arduinoPin: "A0", note: "Tie this same node through a 10 kΩ resistor to GND" },
        { sensorPin: "10 kΩ Resistor (other end)", arduinoPin: "GND", note: "Voltage divider reference" }
      ],
      arduinoCode: `const int STRAIN_SIM_PIN = A0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int raw = analogRead(STRAIN_SIM_PIN);
  float loadPct = map(raw, 0, 1023, 0, 100);

  Serial.print("Raw ADC: ");
  Serial.print(raw);
  Serial.print(" | Relative Load/Bend: ");
  Serial.print(loadPct);
  Serial.println(" %");
  delay(250);
}`
    },
    icon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h4l2-4 3 8 3-8 2 4h4"/><rect x="2" y="5" width="20" height="14" rx="2" opacity="0.35"/></svg>`
  }
];

const state = {
  category: "all",
  nativeOnly: false,
  search: "",
  selectedId: null,
  activeTab: "overview"
};

let lastTriggerElement = null;

const sensorGrid = document.getElementById("sensor-grid");
const emptyResults = document.getElementById("empty-results");
const resultsStatus = document.getElementById("results-status");
const searchInput = document.getElementById("sensor-search");
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
const tinkercadToggleBtn = document.getElementById("tinkercad-native-toggle");
const resetFiltersBtn = document.getElementById("reset-filters-btn");

const detailPlaceholder = document.getElementById("detail-placeholder");
const detailContent = document.getElementById("detail-content");
const modalBackdrop = document.getElementById("detail-modal-backdrop");
const modalDialog = document.getElementById("detail-modal");
const modalContentHost = document.getElementById("modal-content-host");

const desktopMediaQuery = window.matchMedia("(min-width: 960px)");

function isDesktopView() {
  return desktopMediaQuery.matches;
}

function getFilteredSensors() {
  const query = state.search.trim().toLowerCase();
  return SENSORS.filter((sensor) => {
    if (state.category !== "all" && sensor.category !== state.category) {
      return false;
    }
    if (state.nativeOnly && !sensor.tinkercad.native) {
      return false;
    }
    if (!query) return true;

    const searchableText = [
      sensor.name,
      sensor.examples,
      sensor.categoryLabel,
      sensor.quantity,
      sensor.signalType,
      sensor.shortSummary,
      sensor.purpose,
      sensor.operatingPrinciple,
      sensor.eceNote,
      sensor.tinkercad.partName,
      sensor.tinkercad.badgeText,
      ...sensor.applications
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(query);
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderGrid() {
  const filtered = getFilteredSensors();

  resultsStatus.textContent = `Showing ${filtered.length} of ${SENSORS.length} sensors`;

  if (filtered.length === 0) {
    sensorGrid.innerHTML = "";
    emptyResults.hidden = false;
    return;
  }

  emptyResults.hidden = true;

  sensorGrid.innerHTML = filtered
    .map((sensor) => {
      const isSelected = sensor.id === state.selectedId;
      const badgeClass = sensor.tinkercad.native ? "is-native" : "is-simulated";
      const badgeLabel = sensor.tinkercad.native ? "In Tinkercad" : "Sim Equivalent";

      return `
        <div class="sensor-card-item" role="listitem">
          <button
            type="button"
            class="sensor-card${isSelected ? " is-selected" : ""}"
            data-sensor-id="${escapeHtml(sensor.id)}"
            aria-pressed="${isSelected ? "true" : "false"}"
          >
            <div class="card-photo-wrap">
              <img
                class="card-photo"
                src="${escapeHtml(sensor.image)}"
                data-root-src="${escapeHtml(sensor.image.replace(/^images\//, ""))}"
                alt="${escapeHtml(sensor.imageAlt)}"
                loading="lazy"
              >
              <div class="card-photo-badges">
                <span class="category-tag">${escapeHtml(sensor.categoryLabel)}</span>
                <span class="tinkercad-badge ${badgeClass}">${escapeHtml(badgeLabel)}</span>
              </div>
            </div>
            <div class="card-body">
              <div class="card-title-row">
                <span class="card-mini-icon">${sensor.icon}</span>
                <h3 class="card-title">${escapeHtml(sensor.name)}</h3>
              </div>
              <p class="card-quantity">${escapeHtml(sensor.quantity)}</p>
              <p class="card-summary">${escapeHtml(sensor.shortSummary)}</p>
              <div class="card-footer">
                <span>${escapeHtml(sensor.signalType)}</span>
                <span class="card-cta">${isSelected ? "Selected" : "Inspect & Wire →"}</span>
              </div>
            </div>
          </button>
        </div>
      `;
    })
    .join("");
}

function buildOverviewTabMarkup(sensor) {
  const specsHtml = sensor.characteristics
    .map(
      (item) => `
        <div class="spec-item">
          <dt>${escapeHtml(item.label)}</dt>
          <dd>${escapeHtml(item.value)}</dd>
        </div>
      `
    )
    .join("");

  const appsHtml = sensor.applications
    .map((app) => `<li>${escapeHtml(app)}</li>`)
    .join("");

  return `
    <div class="detail-body">
      <section class="detail-section">
        <h3>Purpose</h3>
        <p>${escapeHtml(sensor.purpose)}</p>
      </section>

      <section class="detail-section">
        <h3>Operating Principle</h3>
        <p>${escapeHtml(sensor.operatingPrinciple)}</p>
      </section>

      <section class="detail-section">
        <h3>Key Characteristics</h3>
        <dl class="specs-grid">
          ${specsHtml}
        </dl>
      </section>

      <section class="detail-section">
        <h3>Typical Applications</h3>
        <ul class="apps-list">
          ${appsHtml}
        </ul>
      </section>

      <section class="detail-section ece-note">
        <h3>ECE Interfacing Note</h3>
        <p>${escapeHtml(sensor.eceNote)}</p>
      </section>
    </div>
  `;
}

function buildTinkercadTabMarkup(sensor) {
  const tk = sensor.tinkercad;
  const badgeClass = tk.native ? "is-native" : "is-simulated";

  const wiringRows = tk.wiring
    .map(
      (row) => `
        <tr>
          <td>${escapeHtml(row.sensorPin)}</td>
          <td><span class="pin-chip">${escapeHtml(row.arduinoPin)}</span></td>
          <td>${escapeHtml(row.note)}</td>
        </tr>
      `
    )
    .join("");

  return `
    <div class="detail-body">
      <div class="tinkercad-part-card">
        <span class="tinkercad-badge ${badgeClass}">${escapeHtml(tk.badgeText)}</span>
        <p class="tinkercad-part-name">Search in Tinkercad: ${escapeHtml(tk.partName)}</p>
        <p>${escapeHtml(tk.simTip)}</p>
      </div>

      <section class="detail-section">
        <h3>Arduino Uno R3 Wiring</h3>
        <table class="wiring-table">
          <thead>
            <tr>
              <th scope="col">Sensor Pin</th>
              <th scope="col">Arduino Pin</th>
              <th scope="col">Connection Note</th>
            </tr>
          </thead>
          <tbody>
            ${wiringRows}
          </tbody>
        </table>
      </section>

      <section class="detail-section">
        <h3>Starter Tinkercad Arduino Sketch</h3>
        <div class="code-card">
          <div class="code-header">
            <span>Arduino C++ (Paste into Code → Text)</span>
            <button type="button" class="copy-code-btn" data-action="copy-code">
              Copy Code
            </button>
          </div>
          <pre class="code-pre"><code>${escapeHtml(tk.arduinoCode)}</code></pre>
        </div>
      </section>
    </div>
  `;
}

function buildDetailMarkup(sensor, filteredList, titleId) {
  const currentIndex = filteredList.findIndex((item) => item.id === sensor.id);
  const effectiveList = currentIndex >= 0 ? filteredList : SENSORS;
  const effectiveIndex =
    currentIndex >= 0
      ? currentIndex
      : SENSORS.findIndex((item) => item.id === sensor.id);

  const hasPrev = effectiveIndex > 0;
  const hasNext = effectiveIndex < effectiveList.length - 1;
  const tkBadgeClass = sensor.tinkercad.native ? "is-native" : "is-simulated";
  const isOverview = state.activeTab === "overview";

  return `
    <div class="detail-header">
      <div class="detail-title-group">
        <span class="detail-icon">${sensor.icon}</span>
        <div>
          <div class="detail-badges">
            <span class="category-tag">${escapeHtml(sensor.categoryLabel)}</span>
            <span class="tinkercad-badge ${tkBadgeClass}">${escapeHtml(sensor.tinkercad.badgeText)}</span>
          </div>
          <h2 id="${escapeHtml(titleId)}" class="detail-title" tabindex="-1">${escapeHtml(sensor.name)}</h2>
          <p class="detail-subtitle">${escapeHtml(sensor.examples)}</p>
        </div>
      </div>
      <button type="button" class="close-btn" data-action="close" aria-label="Close sensor details">
        <span aria-hidden="true">×</span> Close
      </button>
    </div>

    <figure class="detail-photo-figure">
      <img
        class="detail-photo"
        src="${escapeHtml(sensor.image)}"
        data-root-src="${escapeHtml(sensor.image.replace(/^images\//, ""))}"
        alt="${escapeHtml(sensor.imageAlt)}"
      >
      <figcaption class="detail-photo-caption">${escapeHtml(sensor.imageCaption)}</figcaption>
    </figure>

    <div class="detail-tabs" role="tablist" aria-label="Sensor information sections">
      <button
        type="button"
        role="tab"
        class="detail-tab-btn${isOverview ? " is-active" : ""}"
        aria-selected="${isOverview ? "true" : "false"}"
        data-tab="overview"
      >
        Theory &amp; Specs
      </button>
      <button
        type="button"
        role="tab"
        class="detail-tab-btn${!isOverview ? " is-active" : ""}"
        aria-selected="${!isOverview ? "true" : "false"}"
        data-tab="tinkercad"
      >
        Use in Tinkercad &amp; Code
      </button>
    </div>

    <div role="tabpanel">
      ${isOverview ? buildOverviewTabMarkup(sensor) : buildTinkercadTabMarkup(sensor)}
    </div>

    <div class="detail-nav">
      <button
        type="button"
        class="nav-btn"
        data-action="prev"
        ${hasPrev ? "" : "disabled"}
      >
        ← Previous
      </button>
      <span class="detail-position">
        ${effectiveIndex + 1} of ${effectiveList.length}
      </span>
      <button
        type="button"
        class="nav-btn"
        data-action="next"
        ${hasNext ? "" : "disabled"}
      >
        Next →
      </button>
    </div>
  `;
}

function renderDetailView({ focusTarget = null } = {}) {
  const sensor = SENSORS.find((item) => item.id === state.selectedId);
  const filtered = getFilteredSensors();

  if (!sensor) {
    detailContent.hidden = true;
    detailContent.innerHTML = "";
    detailPlaceholder.hidden = false;
    closeModal();
    return;
  }

  if (isDesktopView()) {
    closeModal({ clearSelection: false, restoreFocus: false });
    detailPlaceholder.hidden = true;
    detailContent.hidden = false;
    detailContent.innerHTML = buildDetailMarkup(sensor, filtered, "detail-active-title");

    if (focusTarget === "title") {
      const heading = detailContent.querySelector("#detail-active-title");
      if (heading) heading.focus();
    } else if (focusTarget === "tab") {
      const activeTabEl = detailContent.querySelector(".detail-tab-btn.is-active");
      if (activeTabEl) activeTabEl.focus();
    } else if (focusTarget === "prev" || focusTarget === "next") {
      const btn = detailContent.querySelector(`[data-action="${focusTarget}"]`);
      if (btn && !btn.disabled) btn.focus();
      else {
        const heading = detailContent.querySelector("#detail-active-title");
        if (heading) heading.focus();
      }
    }
  } else {
    detailContent.hidden = true;
    detailPlaceholder.hidden = false;
    modalContentHost.innerHTML = buildDetailMarkup(
      sensor,
      filtered,
      "modal-sensor-title"
    );
    modalBackdrop.hidden = false;
    document.body.classList.add("modal-open");

    if (focusTarget === "tab") {
      const activeTabEl = modalContentHost.querySelector(".detail-tab-btn.is-active");
      if (activeTabEl) activeTabEl.focus();
    } else if (focusTarget === "prev" || focusTarget === "next") {
      const btn = modalContentHost.querySelector(`[data-action="${focusTarget}"]`);
      if (btn && !btn.disabled) btn.focus();
      else {
        const closeBtn = modalContentHost.querySelector('[data-action="close"]');
        if (closeBtn) closeBtn.focus();
      }
    } else {
      const closeBtn = modalContentHost.querySelector('[data-action="close"]');
      if (closeBtn) closeBtn.focus();
    }
  }
}

function closeModal({ clearSelection = true, restoreFocus = true } = {}) {
  if (!modalBackdrop.hidden) {
    modalBackdrop.hidden = true;
    modalContentHost.innerHTML = "";
    document.body.classList.remove("modal-open");
  }
  if (clearSelection && state.selectedId !== null) {
    state.selectedId = null;
    renderGrid();
  }
  if (restoreFocus && lastTriggerElement && document.contains(lastTriggerElement)) {
    lastTriggerElement.focus();
    lastTriggerElement = null;
  }
}

function selectSensor(sensorId, triggerEl = null, focusTarget = "title") {
  if (triggerEl) {
    lastTriggerElement = triggerEl;
  }
  state.selectedId = sensorId;
  renderGrid();
  if (!triggerEl) {
    const matchingCard = sensorGrid.querySelector(
      `[data-sensor-id="${CSS.escape(sensorId)}"]`
    );
    if (matchingCard) lastTriggerElement = matchingCard;
  }
  renderDetailView({ focusTarget });
}

function clearSelection() {
  const triggerToRestore = lastTriggerElement;
  state.selectedId = null;
  renderGrid();
  renderDetailView();
  if (triggerToRestore && document.contains(triggerToRestore)) {
    triggerToRestore.focus();
  }
  lastTriggerElement = null;
}

function stepSelection(direction) {
  const filtered = getFilteredSensors();
  const list = filtered.some((s) => s.id === state.selectedId) ? filtered : SENSORS;
  const currentIndex = list.findIndex((s) => s.id === state.selectedId);
  if (currentIndex === -1) return;

  const targetIndex = currentIndex + direction;
  if (targetIndex < 0 || targetIndex >= list.length) return;

  const nextSensor = list[targetIndex];
  const focusAction = direction < 0 ? "prev" : "next";
  selectSensor(nextSensor.id, null, focusAction);
}

async function copySensorCode(buttonEl) {
  const sensor = SENSORS.find((item) => item.id === state.selectedId);
  if (!sensor) return;

  try {
    await navigator.clipboard.writeText(sensor.tinkercad.arduinoCode);
    buttonEl.textContent = "Copied!";
    buttonEl.classList.add("is-copied");
    window.setTimeout(() => {
      if (document.contains(buttonEl)) {
        buttonEl.textContent = "Copy Code";
        buttonEl.classList.remove("is-copied");
      }
    }, 1800);
  } catch {
    buttonEl.textContent = "Select & Ctrl+C";
  }
}

function handleDetailAction(event) {
  const tabBtn = event.target.closest("[data-tab]");
  if (tabBtn) {
    state.activeTab = tabBtn.dataset.tab;
    renderDetailView({ focusTarget: "tab" });
    return;
  }

  const actionBtn = event.target.closest("[data-action]");
  if (!actionBtn) return;

  const action = actionBtn.dataset.action;
  if (action === "close") {
    clearSelection();
  } else if (action === "prev") {
    stepSelection(-1);
  } else if (action === "next") {
    stepSelection(1);
  } else if (action === "copy-code") {
    copySensorCode(actionBtn);
  }
}

function trapFocusInModal(event) {
  if (modalBackdrop.hidden || event.key !== "Tab") return;

  const focusable = Array.from(
    modalDialog.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  );
  if (focusable.length === 0) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

// Event Listeners
sensorGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-sensor-id]");
  if (!card) return;
  const sensorId = card.dataset.sensorId;
  selectSensor(sensorId, card, "title");
});

detailContent.addEventListener("click", handleDetailAction);
modalContentHost.addEventListener("click", handleDetailAction);

modalBackdrop.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) {
    clearSelection();
  }
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.category = btn.dataset.category;
    filterButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
    renderGrid();
    if (state.selectedId) {
      renderDetailView();
    }
  });
});

tinkercadToggleBtn.addEventListener("click", () => {
  state.nativeOnly = !state.nativeOnly;
  tinkercadToggleBtn.classList.toggle("is-active", state.nativeOnly);
  tinkercadToggleBtn.setAttribute("aria-pressed", state.nativeOnly ? "true" : "false");
  renderGrid();
  if (state.selectedId) {
    renderDetailView();
  }
});

searchInput.addEventListener("input", () => {
  state.search = searchInput.value;
  renderGrid();
  if (state.selectedId) {
    renderDetailView();
  }
});

resetFiltersBtn.addEventListener("click", () => {
  state.category = "all";
  state.nativeOnly = false;
  state.search = "";
  searchInput.value = "";
  tinkercadToggleBtn.classList.remove("is-active");
  tinkercadToggleBtn.setAttribute("aria-pressed", "false");
  filterButtons.forEach((btn) => {
    const isAll = btn.dataset.category === "all";
    btn.classList.toggle("is-active", isAll);
    btn.setAttribute("aria-pressed", isAll ? "true" : "false");
  });
  renderGrid();
  searchInput.focus();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.selectedId !== null) {
    event.preventDefault();
    clearSelection();
    return;
  }
  trapFocusInModal(event);
});

desktopMediaQuery.addEventListener("change", () => {
  if (state.selectedId !== null) {
    renderDetailView();
  }
});

// Fallback if sensor images are hosted in the repository root instead of images/
document.addEventListener(
  "error",
  (event) => {
    const target = event.target;
    if (!(target instanceof HTMLImageElement)) return;
    const rootSrc = target.dataset.rootSrc;
    if (rootSrc && !target.dataset.triedRoot) {
      target.dataset.triedRoot = "1";
      target.src = rootSrc;
    }
  },
  true
);

// Initial Render
renderGrid();
