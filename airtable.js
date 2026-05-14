const AT_TOKEN = 'pati2iNHei5FomBhb.f3964e799e2f5b1514bc21964ce58589c8a15e01efec1f97233027a1f31e6066';
const AT_BASE  = 'appu4HOsDXOseKEKc';
const AT_TABLE = 'tblekX2fBPExxu9zS';
const AT_URL   = `https://api.airtable.com/v0/${AT_BASE}/${AT_TABLE}`;

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  const method = event.httpMethod;
  const params = event.queryStringParameters || {};
  const recordId = params.recordId || '';

  let url = AT_URL;
  if (recordId) url += `/${recordId}`;
  if (params.offset) url += `?pageSize=100&offset=${params.offset}`;
  else if (method === 'GET' && !recordId) url += '?pageSize=100';

  try {
    const fetchOptions = {
      method,
      headers: {
        'Authorization': `Bearer ${AT_TOKEN}`,
        'Content-Type': 'application/json'
      }
    };

    if (event.body && method !== 'GET') {
      fetchOptions.body = event.body;
    }

    const response = await fetch(url, fetchOptions);
    const data = await response.json();

    return {
      statusCode: response.status,
      headers,
      body: JSON.stringify(data)
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: err.message })
    };
  }
};
