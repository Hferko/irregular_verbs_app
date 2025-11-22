import React, { Component } from "react";
import '@ant-design/v5-patch-for-react-19';
import { ToastContainer, toast } from 'react-toastify';
import { Input, Button, Divider, Progress } from "antd";
import dictionary from "../datas";

//const finish = dictionary.length / 2;
const finish = 10;

class Level extends Component {
  state = {
    value: "",
    timeOut: false,
    round: Math.floor(Math.random() * (dictionary.length)),
    start: 0,
    timer: 20,
    randomTense: "",
    wrongAnswer: "",    
    hangForras: "",
    wrongList: []
  }

  componentDidMount() {
    this.randomTense()
    this.startTimeout()
  }

  componentDidUpdate() {
    if (this.state.timer === 0) {
      clearInterval(this.interval);
    }
  }

  componentWillUnmount() {
    clearTimeout(this.timeout);
    clearInterval(this.interval)
  }

  randomTense = async () => {
    let TenseArray = ["infinitive", "simple", "participle"]
    let randomTense = await TenseArray[Math.floor(Math.random() * TenseArray.length)];
    this.setState({ randomTense: randomTense });
  }

  startTimeout = () => {
    this.timeout = setTimeout(() => {
      this.setState({ timeOut: true })
    }, 20000)

    this.interval = setInterval(() => {
      this.setState({ timer: this.state.timer - 1 });
    }, 1000)
  }

  handleRestart = () => {
    this.setState({ timer: 20, timeOut: false, wrongAnswer: "" });
    this.startTimeout();
  }

  handleChange = (event) => {
    this.setState({ value: event.target.value });
  }

  setTimeoutSegedfuggveny = () => {
    this.randomTense();
  }

  selectTense = (igeido) => {
    if (dictionary[this.state.round][igeido] === this.state.value) {

      this.setState({
        round: (this.state.round + 1) % dictionary.length, timer: 20,
        wrongAnswer: "",
        start: this.state.start + 1
      }, () => {
        // sorsoljon újabb random igeidőt:
        this.randomTense();

        // stop setTmeout - start new setTimeout 
        clearTimeout(this.timeout);
        this.timeout = setTimeout(() => {
          this.setState({ timeOut: true })
        }, 20100);
      })
    }
    else {      
      this.setState({ wrongAnswer: `${dictionary[this.state.round].voca + " → " + dictionary[this.state.round][igeido]}` }, () => {
        this.setState({
          round: (this.state.round + 1) % dictionary.length, timer: 20,
          wrongList: this.state.wrongList.concat(this.state.wrongAnswer),
          start: this.state.start + 1,
          hangForras: dictionary[this.state.round][this.state.randomTense + "Mp"]
        })
      });      
      
      this.randomTense();
      clearTimeout(this.timeout);
      this.timeout = setTimeout(() => {
        this.setState({ timeOut: true })
      }, 20100);
    }
  }

  checkMatched = () => {
    // Igeidő kiválasztása
    // ---- simple -----------
    if (this.state.randomTense === 'simple') {
      console.log(dictionary[this.state.round].simple);
      this.selectTense('simple')
    }

    // ---- infinitive -----------
    if (this.state.randomTense === 'infinitive') {
      console.log(dictionary[this.state.round].infinitive);
      this.selectTense('infinitive')
    }

    // --- participle ------------
    if (this.state.randomTense === 'participle') {
      console.log(dictionary[this.state.round].participle);
      this.selectTense('participle')
    }
  }

  handleSubmit = (event) => {
    event.preventDefault();
    if (this.state.timeOut) {
      toast.info('Kattints az újraindítás gombra a folytatáshoz');
      return;
    }

    if (!this.state.value.trim()) {
      toast.error('Kérlek írd be a választ.');
      return;
    }
    
    this.setState({ value: "", wrongAnswer: "" });
    clearTimeout(this.timeout);
    this.timeout = setTimeout(() => {
      this.setState({ timeOut: true })
    }, 20100);

    this.checkMatched()
  }

  handleRedirect = () => {
    window.location.reload();
  }

  handleAudio = (event) => {
    event.preventDefault();
    let element = event.target;
    let audio = document.getElementById('audio');
    let source = document.getElementById('audioSource');
    source.src = element.getAttribute('data-value') 
    console.log(element.getAttribute('data-value'));
    audio.load();
    audio.play();
  }

  render() {
    return (
      <>
        {this.state.start < finish ? <h2>Rendhagyó igék</h2> : <h1>Game Over</h1>}

        <main>
          {this.state.start < finish ?
            <>
              <Progress percent={Math.round(this.state.start / finish * 100)} status="active" />
              <article>
                <h2>{this.state.start}/{finish}</h2>
              </article>

              {/* <h3>🇭🇺</h3> */}
              <h2>{dictionary[this.state.round].voca}</h2>

              <div style={{ fontSize: '1rem' }}>
                Legyen:&nbsp;
                <span style={{ color: 'red', fontSize: '1.4rem' }}>
                  <b>
                    {this.state.randomTense ===
                      'infinitive' ? 'infinitive'
                      : this.state.randomTense === 'simple' ? 'simple past' : 'past participle'}
                  </b>
                </span>
              </div>

              <form onSubmit={this.handleSubmit}>
                <div style={{ display: 'flex' }}>
                  <Input
                    type="text"
                    name="voca"
                    id="voca"
                    value={this.state.value}
                    onChange={this.handleChange}
                  />

                  <Button
                    color="purple"
                    size="large"
                    variant="solid"
                    type="submit"
                    onClick={this.handleSubmit}
                  >
                    ELKÜLD &#8667;
                  </Button>
                  <ToastContainer />
                </div>
              </form>

              <div className="timer">
                <Button className={`${this.state.timer <= 16 && 'disabled'}`}>5</Button>
                <Button className={`${this.state.timer <= 12 && 'disabled'}`}>4</Button>
                <Button className={`${this.state.timer <= 8 && 'disabled'}`}>3</Button>
                <Button className={`${this.state.timer <= 4 && 'disabled'}`}>2</Button>
                <Button className={`${this.state.timer <= 0 && 'disabled'}`}>1</Button>
                <Button
                  onClick={this.handleRestart}
                  color="pink"
                  variant="solid"
                  style={{ display: (this.state.timeOut) ? 'block' : 'none' }}
                >
                  RETRY
                </Button>
              </div>

              {this.state.wrongAnswer && (
                <>
                  <Divider />
                  <p>Az előző válasz hibás. Helyesen:</p>
                  <div>
                    <li style={{ display: 'block' }}>
                      <p
                        className="answer"
                        onClick={this.handleAudio}                       
                        // data-value={dictionary[this.state.round - 1] ?
                        //   dictionary[this.state.round - 1][this.state.randomTense + "Mp"]
                        //   :
                        //   dictionary[this.state.round][this.state.randomTense + "Mp"]
                        // }
                        data-value={this.state.hangForras}
                      >
                        &#128266;<br />{this.state.wrongAnswer}
                      </p>
                    </li>

                    <audio id="audio" controls style={{ display: 'none' }}>
                      <source id="audioSource"></source>
                      A böngésződ nem támogatja az audio lejátszását.
                    </audio>

                  </div>
                </>
              )}
            </>
            :
            <>
              <h4>A rossz válaszok áttekintése </h4>
              <div>
                {this.state.wrongList.length > 0 ?
                  <ul className="hibalista">
                    {this.state.wrongList.map((answer, index) => (
                      <li key={index}>{answer}</li>
                    ))}
                  </ul>
                  :
                  <ul className="hibalista">
                    <li>Minden válasz helyes volt</li>
                  </ul>
                }

              </div>

              <div style={{ textAlign: 'center' }}>
                <Button
                  block size="large"
                  color="purple"
                  variant="solid"
                  onClick={this.handleRedirect}
                >
                  ÚJRAKEZDÉS
                </Button>
              </div>
            </>
          }
        </main>
      </>
    )
  }
}
export default Level;
