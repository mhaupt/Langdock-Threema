const options = {
  url: `https://msgapi.threema.ch/credits?from=${data.auth.threemaId}&secret=${data.auth.secret}`,
  method: 'GET',
  headers: {
    'Content-Type': 'text/plain',
    'Accept': 'text/plain',
  }
};

const response = await ld.request(options);

return { credits: Number(response.text) };