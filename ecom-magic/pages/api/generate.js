export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { imageBase64, productName, scene, person, style, angle, avatar, problem } = req.body;
  if (!imageBase64) return res.status(400).json({ error: 'Imagen requerida' });
  const FAL_KEY = process.env.FAL_KEY;
  if (!FAL_KEY) return res.status(500).json({ error: 'FAL_KEY no configurada' });
  const scenes = {
    workshop: 'professional electronics repair workshop with tools on workbench, warm industrial lighting',
    home: 'clean modern home environment, cozy natural lighting',
    outdoor: 'dramatic outdoor night adventure, mountains and stars, dark cinematic lighting',
    gym: 'modern gym, energetic atmosphere, fitness equipment visible',
    studio: 'clean white photography studio, soft professional lighting',
  };
  const persons = {
    man30: 'confident Latin American male technician in his 30s, wearing safety glasses',
    man4555: 'confident Latin American male professional 45-55 years old, well dressed',
    woman30: 'confident Latin American female professional in her late 20s, smiling naturally',
    woman4555: 'confident Latin American female professional 45-55 years old, elegant',
    couple: 'happy smiling Latin American couple in their 30s',
    young: 'young Latin American person in their early 20s, big smile',
    kid: 'happy excited Latin American child around 8 years old',
  };
  const styles = {
    t1: 'dark dramatic cinematic style, dark blue and black background, strong rim lighting, person on right side',
    t2: 'modern lifestyle dark background, professional and sleek, bold vibrant colors, person on right side',
    t3: 'bright clean light gray background, health and fitness lifestyle, person on right side',
    t4: 'dark tech futuristic environment, blue and cyan glow effects, person on right side',
    t5: 'colorful vibrant pink background, playful fun theme, person on right side',
  };
  const extraContext = angle ? `Marketing angle: ${angle}. ` : '';
  const avatarContext = avatar ? `Target audience: ${avatar}. ` : '';
  const prompt = `Professional commercial advertisement photo for Latin American e-commerce. ${persons[person] || persons.man30}, in ${scenes[scene] || scenes.workshop}, confidently using or holding "${productName || 'product'}". ${styles[style] || styles.t1}. ${extraContext}${avatarContext}Product prominently visible on left side. Photo-realistic, high quality commercial photography, vibrant colors, sharp focus, vertical 9:16. No text, no watermarks, no logos.`;
  try {
    const response = await fetch('https://fal.run/fal-ai/flux-pro/kontext', {
      method: 'POST',
      headers: { 'Authorization': `Key ${FAL_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, image_url: imageBase64, num_inference_steps: 28, guidance_scale: 3.5, num_images: 1, image_size: 'portrait_16_9' }),
    });
    const data = await response.json();
    if (data.error) return res.status(400).json({ error: data.error });
    if (!data.images?.[0]) return res.status(400).json({ error: 'No se generó imagen' });
    res.json({ imageUrl: data.images[0].url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
export const config = { api: { bodyParser: { sizeLimit: '20mb' } } };
