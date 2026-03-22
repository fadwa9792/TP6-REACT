import { useState, useEffect } from 'react';

function Horloge() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <p>
      Heure actuelle : {time.toLocaleTimeString()}
    </p>
  );
}

export default Horloge;