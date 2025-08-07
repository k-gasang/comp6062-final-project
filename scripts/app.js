console.log('JS Loaded');

const app = Vue.createApp({
    data() {
        return {
            profileModule: 
            {
               user_profile: {
                    first_name: '',
                    last_name: '',
                    age: '',
                    avatar_url: ''
               } 
            },
            weatherModule: 
            {
                weather_data: 
                {
                    location: 
                        {
                            city: 'London',
                            region: 'Ontario',
                            country: 'Canada'
                        }
               }
            },
            dictionaryModule: []
        };
    },
    computed: {
        weatherLocation(){
            return `?city=${this.weatherModule.weather_data.location.city}
                    &province=${this.weatherModule.weather_data.location.region}
                    &country=${this.weatherModule.weather_data.location.country}`;
        },
        
        definedWord(){
            return `?word=${this.dictionaryModule.word}`;
        }
    },

    created() {
        this.fetchProfileModule();
        this.fetchWeatherModule();
    },

    methods: {
        fetchProfileModule() {
            fetch('https://comp6062.liamstewart.ca/random-user-data')
                .then(response => {
                 return response.json();
            })
            .then(data => {
                this.profileModule = data;
            })
            .catch(error => {
                console.log(error);
            })
        },
        fetchWeatherModule() {
            let urlWeather = 'https://comp6062.liamstewart.ca/weather-data' + this.weatherLocation; //append the API URL with user defined location
            console.log(urlWeather); // Log the URL to check if it's correct
            fetch(urlWeather)
                .then(response => {
                    return response.json();
            })
            .then(data => {
                 this.weatherModule = data;
            })
            .catch(error => {
            console.log(error);
                })
        },
        fetchDictionaryModule(){
            let urlWord = 'https://comp6062.liamstewart.ca/api/define' + this.definedWord; //append the API URL with user defined word
            console.log(urlWord); // Log the URL to check if it's correct
            fetch(urlWord)
                .then(response => {
                    return response.json();
            })
            .then(data => {
                 this.dictionaryModule = data;
            })
            .catch(error => {
            console.log(error);
                })
        }
    }

});

app.mount('#app');