import { supabase } from '../../../lib/supabaseClient';

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'PUT') {
    const { name, image, average_weight } = req.body;
    const { data, error } = await supabase
      .from('animals')
      .update({ name, image, average_weight })
      .eq('id', id);
    if (error) return res.status(500).json({ error });
    return res.status(200).json(data);
  }

  if (req.method === 'DELETE') {
    const { data, error } = await supabase.from('animals').delete().eq('id', id);
    if (error) return res.status(500).json({ error });
    return res.status(200).json(data);
  }
}
