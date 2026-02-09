import { Typography, Row, Col, Divider } from "antd";

const { Title, Text } = Typography;

const WeatherCard = ({ weather }) => {
  const { name, main, weather: details, wind } = weather;
  const description = details[0].description;
  const iconCode = details[0].icon;

  return (
    <div style={{ marginTop: 10, textAlign: "center" }}>
      <Title level={3} style={{ color: "#000", margin: 0 }}>
        {name}
      </Title>
      <Text style={{ color: "rgba(0, 0, 0, 0.6)", fontSize: "12px" }}>
        {new Date().toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
        })}
      </Text>

      <div style={{ margin: "5px 0" }}>
        <img
          src={`https://openweathermap.org/img/wn/${iconCode}@2x.png`} 
          alt="weather-icon"
          style={{
            width: "80px",
            marginBottom: "-10px",
          }}
        />
        <Title
          level={1}
          style={{
            color: "#000",
            fontSize: "50px", 
            margin: 0,
            lineHeight: 1,
          }}
        >
          {Math.round(main.temp)}°
        </Title>
        <Text
          style={{
            color: "#000",
            textTransform: "capitalize",
            fontSize: "14px",
          }}
        >
          {description}
        </Text>
      </div>

      <Divider
        style={{ borderColor: "rgba(0, 0, 0, 0.1)", margin: "15px 0" }}
      />

      
      <Row gutter={[8, 8]}>
        {[
          { label: "FEELS LIKE", value: `${Math.round(main.feels_like)}°` },
          { label: "HUMIDITY", value: `${main.humidity}%` },
          { label: "WIND", value: `${wind.speed} m/s` },
          { label: "PRESSURE", value: `${main.pressure} hPa` },
        ].map((item, index) => (
          <Col span={12} key={index}>
            <div style={statItemStyle}>
              <Text style={labelStyle}>{item.label}</Text>
              <Text style={valueStyle}>{item.value}</Text>
            </div>
          </Col>
        ))}
      </Row>
    </div>
  );
};

const statItemStyle = {
  background: "rgba(0, 0, 0, 0.05)",
  padding: "8px",
  borderRadius: "12px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  border: "1px solid rgba(0, 0, 0, 0.05)",
};

const labelStyle = {
  color: "rgba(0, 0, 0, 0.5)",
  fontSize: "10px",
  fontWeight: "700",
  letterSpacing: "0.5px",
};

const valueStyle = {
  color: "#000",
  fontSize: "14px",
  fontWeight: "600",
};

export default WeatherCard;
