import api from './api';

const getServices = async () => {
  const res = await api.get('/services');
  return res.data;
};

export default { getServices };
