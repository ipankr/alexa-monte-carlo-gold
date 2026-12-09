export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(200).send('OK');
  }

  const request = req.body?.request || {};
  const intentName = request.intent?.name || '';
  let directives = [];

  if (
    request.type === 'LaunchRequest' ||
    (request.type === 'IntentRequest' &&
      (intentName === 'PlayMonteCarloGold' || intentName === 'AMAZON.ResumeIntent'))
  ) {
    directives = [
      {
        type: 'AudioPlayer.Play',
        playBehavior: 'REPLACE_ALL',
        audioItem: {
          stream: {
            url: 'https://mc-mcgold.hostingradio.ru/mcgold96.aacp',
            token: 'mcgold',
            offsetInMilliseconds: 0
          }
        }
      }
    ];
  } else if (
    request.type === 'IntentRequest' &&
    ['AMAZON.StopIntent', 'AMAZON.PauseIntent', 'AMAZON.CancelIntent'].includes(intentName)
  ) {
    directives = [{ type: 'AudioPlayer.Stop' }];
  }

  return res.status(200).json({
    version: '1.0',
    response: {
      shouldEndSession: true,
      directives
    }
  });
}
