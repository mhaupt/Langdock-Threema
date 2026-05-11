const options = {
  url: `https://msgapi.threema.ch/send_simple?to=${data.input.to}&text=${encodeURIComponent(data.input.text)}&from=${data.auth.threemaId}&secret=${data.auth.secret}`,
  method: 'POST',
  headers: {
    'accept': '*/*',
    'Content-Type': 'application/x-www-form-urlencoded; charset=utf-8',
  }
};

const response = await ld.request(options);

return { msgid: response.text };