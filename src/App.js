import './App.css';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { useTheme, useMediaQuery } from '@mui/material';

// React
import { useEffect, useState } from 'react';

// Material Ui Imports  
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import CloudIcon from '@mui/icons-material/Cloud';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';

// Axios
import axios from 'axios';
import moment from 'moment/moment';
import 'moment/min/locales';
import { useTranslation } from 'react-i18next';

const theme = createTheme({
  typography: {
    fontFamily: "IBM",
  },
});

function App() {
  // States
  const [dataAndTime, setDataAndTime] = useState("");
  const [locale, setLocale] = useState('ar');
  const { t, i18n } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [temp, setTemp] = useState({
    degree: null,
    description: '',
    min: null,
    max: null,
    icon: ''
  });

  // Hooks
  const muiTheme = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(muiTheme.breakpoints.between('sm', 'md'));

  // Direction
  const direction = locale === "en" ? 'ltr' : 'rtl';

  useEffect(() => {
    moment.locale(locale);
    i18n.changeLanguage(locale);
    setDataAndTime(moment().format('MMMM / Do / YYYY'));
  }, [locale, i18n]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    const fetchWeather = async () => {
      try {
        const response = await axios.get(
          'https://api.openweathermap.org/data/2.5/weather?lat=31.03&lon=31.38&appid=b7547d83b27be2b6c2450b548feb543e',
          { signal: controller.signal }
        );

        const responsTemp = Math.round(response.data.main.temp - 273.15);
        const min = Math.round(response.data.main.temp_min - 273.15);
        const max = Math.round(response.data.main.temp_max - 273.15);
        const description = response.data.weather[0].description;
        const icon = response.data.weather[0].icon;

        setTemp({
          degree: responsTemp,
          min: min,
          max: max,
          description: description,
          icon: `https://openweathermap.org/img/wn/${icon}@2x.png`
        });
        setLoading(false);
      } catch (err) {
        if (err.name !== 'CanceledError') {
          setError('Failed to fetch weather data');
          setLoading(false);
          console.error(err);
        }
      }
    };

    fetchWeather();

    return () => controller.abort();
  }, []);

  // Event Handlers
  function handleLanguageClick() {
    setLocale(locale === "en" ? "ar" : "en");
  }

  return (
    <ThemeProvider theme={theme}>
      <div className="App">
        <Container maxWidth="sm">
          {/* Content Container */}
          <div style={{
            minHeight: "100vh",
            display: 'flex',
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            padding: isMobile ? "15px 0" : "20px 0",
          }}>

            {/* Loading State */}
            {loading && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                <CircularProgress style={{ color: 'white' }} />
                <Typography variant="h6" style={{ color: 'white' }}>
                  {t('loading') || 'Loading...'}
                </Typography>
              </div>
            )}

            {/* Error State */}
            {error && (
              <Alert severity="error" style={{ width: '100%', marginBottom: '20px' }}>
                {error}
              </Alert>
            )}

            {/* Card */}
            {!loading && !error && (
              <div className="card" dir={direction} style={{
                width: '100%',
                backgroundColor: "rgb(28 52 91 /30%)",
                color: 'white',
                padding: isMobile ? "15px" : isTablet ? "18px" : "20px",
                borderRadius: "15px",
                boxShadow: "0px 11px 1px rgba(0,0,0,0.05)"
              }}>
                {/* Content Start */}
                <div>
                  {/* City&Time Start */}
                  <div style={{
                    display: "flex",
                    alignItems: isMobile ? 'center' : 'center',
                    justifyContent: isMobile ? 'center' : "space-around",
                    flexDirection: isMobile ? 'column' : 'row',
                    gap: isMobile ? '8px' : '0',
                    textAlign: 'center',
                  }} dir={direction}>
                    <Typography
                      variant={isMobile ? "h4" : isTablet ? "h3" : "h2"}
                      style={{
                        fontWeight: '600',
                        marginRight: isMobile ? '0' : '20px',
                      }}
                    >
                      {t("Mansoura")}
                    </Typography>

                    <Typography
                      variant={isMobile ? "body2" : isTablet ? "h6" : "h5"}
                      style={{
                        marginRight: isMobile ? '0' : '20px',
                        fontWeight: "200",
                      }}
                    >
                      {dataAndTime}
                    </Typography>
                  </div>
                  {/* City&Time End */}
                  <hr />

                  <div style={{
                    display: 'flex',
                    justifyContent: isMobile ? 'center' : "space-around",
                    flexDirection: isMobile ? 'column' : 'row',
                    alignItems: 'center',
                    gap: isMobile ? '20px' : '0',
                  }}>

                    {/* Degree & Description Start */}
                    <div style={{ textAlign: 'center' }}>
                      {/* Degree Start */}
                      <div style={{
                        display: 'flex',
                        alignItems: "center",
                        justifyContent: "center",
                        gap: isMobile ? '10px' : '15px',
                        flexDirection: isMobile ? 'column' : 'row',
                      }}>
                        <Typography
                          variant={isMobile ? "h2" : isTablet ? "h1" : "h1"}
                          style={{
                            textAlign: 'center',
                            margin: 0,
                          }}
                        >
                          {temp.degree}°C
                        </Typography>
                        {/* Weather Icon */}
                        {temp.icon && (
                          <img
                            src={temp.icon}
                            alt="weather icon"
                            style={{
                              width: isMobile ? '60px' : isTablet ? '80px' : '100px',
                              height: isMobile ? '60px' : isTablet ? '80px' : '100px',
                            }}
                          />
                        )}
                      </div>
                      {/* Degree End */}

                      <Typography
                        variant={isMobile ? "body1" : "h6"}
                        style={{ marginTop: '10px', textTransform: 'capitalize' }}
                      >
                        {t(temp.description) || temp.description}
                      </Typography>

                      {/* Min/Max Start */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: "center",
                        gap: isMobile ? '8px' : '10px',
                        marginTop: '10px',
                        flexWrap: 'wrap',
                      }}>
                        <h5 style={{
                          margin: '0',
                          fontSize: isMobile ? '12px' : isTablet ? '13px' : '14px',
                        }}>
                          {t("min")}: {temp.min}°
                        </h5>
                        <h5 style={{
                          margin: "0",
                          fontSize: isMobile ? '12px' : isTablet ? '13px' : '14px',
                        }}>
                          |
                        </h5>
                        <h5 style={{
                          margin: '0',
                          fontSize: isMobile ? '12px' : isTablet ? '13px' : '14px',
                        }}>
                          {t("max")}: {temp.max}°
                        </h5>
                      </div>
                      {/* Min/Max End */}
                    </div>
                    {/* Degree & Description End */}

                    {/* Cloud Icon - Hidden on Mobile */}
                    <CloudIcon
                      style={{
                        fontSize: isMobile ? '120px' : isTablet ? '150px' : '180px',
                        color: 'white',
                      }}
                    />
                  </div>
                </div>
                {/* Content End */}
              </div>
            )}

            {/* Language Toggle Start */}
            <div dir={direction} style={{
              marginTop: isMobile ? "15px" : "20px",
              width: '100%',
              display: 'flex',
              justifyContent: "flex-end",
            }}>
              <Button
                style={{
                  color: "white",
                  fontSize: isMobile ? '12px' : '14px',
                }}
                variant="text"
                onClick={handleLanguageClick}
              >
                {locale === "en" ? "Arabic" : "إنجليزي"}
              </Button>
            </div>
            {/* Language Toggle End */}
          </div>

        </Container>
      </div>
    </ThemeProvider>
  );
}

export default App;