const STREAM_URL = 'https://mc-mcgold.hostingradio.ru/mcgold96.aacp';

export default {
  async fetch(request) {
    if (request.method !== 'POST') {
      return new Response('OK', { status: 200 });
    }

    const body = await request.json();
    const req = body.request || {};
    const intentName = req.intent ? req.intent.name : '';

    let directives = [];

    if (
      req.type === 'LaunchRequest' ||
      (req.type === 'IntentRequest' &&
        (intentName === 'PlayMonteCarloGold' || intentName === 'AMAZON.ResumeIntent'))
    ) {
      directives = [
        {
          type: 'AudioPlayer.Play',
          playBehavior: 'REPLACE_ALL',
          audioItem: {
            stream: {
              url: STREAM_URL,
              token: 'mcgold',
              offsetInMilliseconds: 0
            }
          }
        }
      ];
    } else if (
      req.type === 'IntentRequest' &&
      ['AMAZON.StopIntent', 'AMAZON.PauseIntent', 'AMAZON.CancelIntent'].includes(intentName)
    ) {
      directives = [{ type: 'AudioPlayer.Stop' }];
    }

    return new Response(
      JSON.stringify({
        version: '1.0',
        response: {
          shouldEndSession: true,
          directives
        }
      }),
      { headers: { 'Content-Type': 'application/json' } }
    );
  }
};
