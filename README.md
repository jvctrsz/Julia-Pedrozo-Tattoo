# Julia Pedrozo Tattoo

Site desenvolvido para uma tatuadora, com foco em seu portfólio. Entregando um site intuitivo, responsivo e que representa sua identidade visual.

O projeto foi criado com o foco de apresentar os trabalhos da tatuadora, facilitar o acesso às informações de contato e oferecer uma experiência simples, visual e objetiva para clientes.

## Deploy

Este é um projeto em produção com domínio próprio.

- [www.juliapedrozotattoo.com.br](https://www.juliapedrozotattoo.com.br)

## Sobre o projeto

O objetivo do projeto foi criar um portfólio digital profissional para a tatuadora Julia Pedrozo, reunindo informações sobre seu trabalho, estilos de tatuagem, portfólio, dúvidas frequentes e formas de contato.

Além das páginas públicas, o projeto também possui uma área administrativa para gerenciamento separado de trabalhos realizados e artes disponíveis.

## Funcionalidades

- Página inicial com os principais trabalhos
- Página de portfólio, com filtro por categoria
- Página de artes disponíveis para tatuagem, com orçamento pelo WhatsApp já com o código da arte
- Página sobre a profissional
- Página de contato
- Página de perguntas frequentes
- Visualização das imagens em tela cheia (lightbox)
- Layout responsivo e acessível (contraste WCAG AA, navegação por teclado, respeito a "reduzir movimento")
- Área administrativa com login protegido
- Upload e gerenciamento separado de trabalhos realizados e artes disponíveis
- Integração com Cloudinary para armazenamento de imagens
- Integração com PostgreSQL hospedado no Neon via Prisma
- SEO: metadados e Open Graph por página, canonical, sitemap, robots e dados estruturados (JSON-LD)
- Deploy em produção com domínio próprio

## Tecnologias utilizadas

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Prisma
- Neon (PostgreSQL)
- Cloudinary
- Upstash Redis (rate limit do login)
- SWR (painel administrativo)
- Motion (lightbox e galeria)
- Headless UI
- Vercel, Vercel Analytics e Vercel Speed Insights

## Estrutura

```
app/
  (site)/        páginas públicas e o layout com menu, rodapé e botão do WhatsApp
  admin/         painel administrativo (sem o menu do site)
  api/           rotas de login, imagens e assinatura de upload
  Components/    componentes das páginas
lib/             autenticação, rate limit, Prisma, Cloudinary e consultas das galerias
prisma/          schema e migrations
src/             configuração (URLs, WhatsApp), tipos e utilitários
```

## Trabalhos realizados e artes disponíveis

Os trabalhos são classificados no banco pelo campo `Image.type`:

- `REALIZADO`: trabalhos concluídos exibidos em `/portfolio`;
- `DISPONIVEL`: artes autorais disponíveis exibidas em `/disponiveis`.

Registros anteriores à classificação permanecem como `REALIZADO` por meio do valor padrão definido no schema e na migration. O painel `/admin` possui áreas separadas para publicar, listar e excluir cada tipo.

Categorias pertencem somente aos trabalhos realizados. Artes disponíveis não exigem título nem categoria, e são exibidas em uma galeria única sem filtros, identificadas por um código.

As galerias de `/portfolio` e `/disponiveis` são buscadas no servidor e chegam prontas no HTML, servidas do cache da Vercel. Elas são revalidadas a cada hora e, na hora, sempre que uma imagem é publicada ou excluída pelo painel. As demais páginas são revalidadas uma vez por dia.

As rotas aceitam o tipo público `realizado` ou `disponivel`:

- `GET /api/images?type=realizado|disponivel` lista somente a coleção solicitada (usado pelo painel);
- `POST /api/images` recebe `type` e exige autenticação; valida a URL do Cloudinary, o `publicId`, a categoria e o título (até 100 caracteres);
- `DELETE /api/images/:id` exige autenticação; remove do banco e depois do Cloudinary;
- `GET /api/cloudinary/sign?type=realizado|disponivel` escolhe a pasta no servidor e assina o upload aceitando só jpg, png e webp.

Uploads realizados ficam na pasta `tattoo-portfolio`. Artes disponíveis usam exclusivamente `tattoo-portfolio-disponiveis`. O cliente não pode escolher outra pasta, e o cadastro valida se o `publicId` pertence à pasta esperada.

O painel usa Headless UI para a navegação acessível entre os dois tipos de trabalho.

## Segurança

- Senha do admin guardada só como hash bcrypt (`ADMIN_PASSWORD_HASH`); a sessão é um JWT (HS256) assinado por um segredo próprio (`AUTH_SECRET`), em cookie `httpOnly`.
- Login limitado a 5 tentativas a cada 15 minutos por IP, com Upstash Redis. Em produção, sem Redis configurado, o login fica bloqueado.
- `POST` e `DELETE` em `/api/images` recusam requisições de outra origem.
- Cabeçalhos `X-Frame-Options`, `frame-ancestors`, `X-Content-Type-Options` e `Referrer-Policy` em todas as rotas, e uma CSP em modo `Report-Only`.

## Infraestrutura

- As funções da Vercel rodam em São Paulo (`gru1`, definido no `vercel.json`), na mesma região do banco no Neon.
- Imagens no Cloudinary; o Redis do rate limit no Upstash.

## Aprendizados

Este projeto foi meu primeiro contato prático com Next.js em um projeto.

Durante o desenvolvimento, pude entender melhor a estrutura do App Router, organização de páginas e deploy em produção com Vercel.

Também tive que lidar com conceitos importantes de SEO e performance, aplicando boas práticas de estrutura semântica, metadados, responsividade e otimização de imagens. Com esses ajustes, o projeto alcançou scores entre 90 e 100 em SEO no Lighthouse e apresentou boas métricas de carregamento no Vercel Speed Insights.

Além disso, o projeto reforçou minha experiência com entrega para cliente real, integração com serviços externos como Cloudinary e Neon.

## Licença

Repositório público apenas para demonstração de portfólio. Todos os direitos reservados: o código não pode ser copiado, modificado, distribuído ou utilizado sem autorização do autor. As imagens, a marca e os trabalhos de tatuagem pertencem a Julia Pedrozo. Veja [LICENSE](LICENSE).

## Autor

Desenvolvido por [João Victor Matias](https://github.com/jvctrsz).

- [LinkedIn](https://www.linkedin.com/in/jvctrsz)
- [E-mail](mailto:jvictor26dev@gmail.com)
