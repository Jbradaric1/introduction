import { supabase } from '../../../lib/supabaseClient';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const { data, error } = await supabase.from('animals').select('*');
    if (error) return res.status(500).json({ error });
    return res.status(200).json(data);
  }

  if (req.method === 'POST') {
    const { name, image, average_weight } = req.body;
    const { data, error } = await supabase.from('animals').insert([{ name, image, average_weight }]);
    if (error) return res.status(500).json({ error });
    return res.status(201).json(data);
  }
}
