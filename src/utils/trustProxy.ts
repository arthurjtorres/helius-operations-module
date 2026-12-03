/**
 * Saltos de proxy confiáveis (`TRUST_PROXY`), para o Express ler o IP real em `X-Forwarded-For`.
 * Ausente = 0 (não confia em nenhum cabeçalho). Só aceita inteiro >= 0: `true` faria o Express
 * confiar em qualquer `X-Forwarded-For` e o cliente forjaria o IP. Valor inválido derruba a subida.
 */
export const trustProxyHops = (env: NodeJS.ProcessEnv = process.env): number => {
  const raw = (env.TRUST_PROXY ?? "").trim();
  if (raw === "") return 0;
  if (!/^\d+$/.test(raw)) throw new Error("TRUST_PROXY deve ser um inteiro >= 0 (número de proxies na frente da API)");
  return Number(raw);
};

export default trustProxyHops;
