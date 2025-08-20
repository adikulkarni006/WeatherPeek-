import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SevereColdIcon from '@mui/icons-material/SevereCold';
import SunnyIcon from '@mui/icons-material/Sunny';

export default function InfoBox({ info }) {
  const INIT_URL = 
  "https://cdn.pixabay.com/photo/2023/10/30/19/10/clouds-8353592_1280.jpg";

  const COLD_URL = "https://images.unsplash.com/photo-1548097160-627fd636ee56?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const HOT_URL = "https://images.unsplash.com/photo-1483513208063-7ae9315481fa?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const RAIN_URL = "https://media.istockphoto.com/id/995247990/photo/rainy-day-concept-hand-holding-smartphone-with-weather-information-show-on-screen-blurred.jpg?s=612x612&w=0&k=20&c=iO1mhntEBuMponvNG4jPIt2cDOZDj7CdFukLWTWlVDI=";

    return (
        <div className="InfoBox">
      <Card sx={{ maxWidth: 345 }}>
      <CardMedia
      component="img"
      height="140"
      image={
        info.humidity > 80
        ? RAIN_URL
        : info.temp > 15
        ? HOT_URL
        : COLD_URL
      }
      alt="Weather image"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city} {
        info.humidity > 80
        ? <ThunderstormIcon/>
        : info.temp > 15
        ? <SunnyIcon/>
        : <SevereColdIcon/>
      }
        </Typography>
        <Typography variant="body2" color="text.secondary" component={"span"}>
        <p>Temperature = {info.temp}&deg;C</p>
        <p>Humidity = {info.humidity}</p>
        <p>Min Temp = {info.tempMin}&deg;C</p>
        <p>Max Temp = {info.tempMax}&deg;C</p>
        <p>
          The weather can be described as <i>{info.weather}</i> and feels_like {info.feelslike}&deg;C
        </p>
        <p>Wind Speed = {info.windSpeed}&deg;</p>
        </Typography>
      </CardContent>
    </Card>
        </div>
    );
}