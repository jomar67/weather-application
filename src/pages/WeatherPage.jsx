import { useState } from "react";
import { Input, Button, Layout, Typography, Spin, message, Space } from "antd";
import { SearchOutlined, EnvironmentOutlined } from "@ant-design/icons";
import WeatherCard from "../components/WeatherCard";
import { fetchWeather } from "../services/WeatherApi";

const { Content } = Layout;
const { Title, Text } = Typography;

const WeatherPage = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!city.trim()) return;
    setLoading(true);
    try {
      const data = await fetchWeather(city);
      setWeather(data);
    } catch (err) {
      message.error(
        err.response?.status === 404
          ? "City not found"
          : "Check API Key or Network",
      );
    } finally {
      setLoading(false);
    }
  };

  const getBackground = () => {
    if (!weather) return "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
    const temp = weather.main.temp;
    if (temp > 25) return "linear-gradient(135deg, #f6d365 0%, #fda085 100%)";
    if (temp < 10) return "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)";
    return "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)";
  };

  return (
    <Layout
      style={{
        minHeight: "100vh",
        background: getBackground(),
        transition: "background 0.5s ease",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <Content
        style={{
          width: "100%",
          maxWidth: "450px", 
          minHeight: "450px",
          background: "rgba(255, 255, 255, 0.2)", 
          backdropFilter: "blur(20px)",
          borderRadius: "24px",
          padding: "30px",
          boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.1)",
          border: "1px solid rgba(255, 255, 255, 0.4)",
          overflow: "hidden", 
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <Title level={3} style={{ color: "#252525", marginBottom: 0 }}>
            Weather Forecast
          </Title>
          <Text style={{ color: "rgba(24, 23, 23, 0.6)" }}>
            Enter a city to get started
          </Text>
        </div>

        <Space.Compact style={{ width: "100%", marginBottom: "15px" }}>
          <Input
            size="large"
            placeholder="Search City..."
            prefix={<EnvironmentOutlined style={{ color: "#000" }} />}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onPressEnter={handleSearch}
            style={{
              borderRadius: "12px 0 0 12px",
              border: "1px solid rgba(0,0,0,0.1)",
            }}
          />
          <Button
            type="primary"
            size="large"
            icon={<SearchOutlined />}
            onClick={handleSearch}
            loading={loading}
            style={{
              borderRadius: "0 12px 12px 0",
              backgroundColor: "#000",
              border: "none",
            }}
          />
        </Space.Compact>

        {loading ? (
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Spin size="large" />
          </div>
        ) : (
          weather && <WeatherCard weather={weather} />
        )}
      </Content>
    </Layout>
  );
};

export default WeatherPage;
