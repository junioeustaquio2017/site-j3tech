import React from "react";
import PageLayout from "@/components/layout/PageLayout";
import PageHeader from "@/components/layout/PageHeader";
import { Cookie, Eye, BarChart, Settings, Shield, CheckCircle } from "lucide-react";

const PoliticaCookies = () => {
  return (
    <PageLayout>
      <PageHeader
        title="Política de Cookies"
        description="Como utilizamos cookies e tecnologias similares em nosso website"
        breadcrumbs={[
          { label: "Início", path: "/" },
          { label: "Política de Cookies" }
        ]}
      />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Última Atualização */}
        <div className="bg-muted/50 border border-border rounded-lg p-5 mb-10">
          <p className="text-sm text-muted-foreground">
            <strong>Última atualização:</strong> {new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Esta Política de Cookies explica como a <strong>J3 Consultoria</strong> (CNPJ: 25.498.024/0001-43) 
            utiliza cookies e tecnologias similares em nosso website.
          </p>
        </div>

        {/* O que são Cookies */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <Cookie className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">1. O que são Cookies?</h2>
              <p className="text-base text-muted-foreground leading-relaxed mb-3">
                Cookies são pequenos arquivos de texto armazenados no seu navegador ou dispositivo quando você visita 
                um website. Eles permitem que o site "lembre" de suas ações e preferências (como login, idioma, 
                tamanho da fonte e outras preferências de exibição) durante um período de tempo.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                Isso significa que você não precisa continuar reinserindo essas informações sempre que retornar ao 
                site ou navegar de uma página para outra.
              </p>
            </div>
          </div>
        </section>

        {/* Por que usamos cookies */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">2. Por que Usamos Cookies?</h2>
          
          <p className="text-base text-muted-foreground mb-4 leading-relaxed">
            Utilizamos cookies para diversos propósitos que melhoram sua experiência em nosso website:
          </p>

          <div className="grid gap-4">
            <div className="border border-border rounded-lg p-5">
              <div className="flex items-start gap-3 mb-2">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <h3 className="text-lg font-semibold">Essenciais ao Funcionamento</h3>
              </div>
              <p className="text-sm text-muted-foreground ml-8">
                Garantir que o website funcione corretamente e que você possa navegar e usar seus recursos
              </p>
            </div>

            <div className="border border-border rounded-lg p-5">
              <div className="flex items-start gap-3 mb-2">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <h3 className="text-lg font-semibold">Melhorar a Experiência</h3>
              </div>
              <p className="text-sm text-muted-foreground ml-8">
                Lembrar suas preferências e configurações para personalizar sua visita
              </p>
            </div>

            <div className="border border-border rounded-lg p-5">
              <div className="flex items-start gap-3 mb-2">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <h3 className="text-lg font-semibold">Análise e Performance</h3>
              </div>
              <p className="text-sm text-muted-foreground ml-8">
                Entender como você interage com o site para melhorarmos continuamente nossos serviços
              </p>
            </div>

            <div className="border border-border rounded-lg p-5">
              <div className="flex items-start gap-3 mb-2">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <h3 className="text-lg font-semibold">Segurança</h3>
              </div>
              <p className="text-sm text-muted-foreground ml-8">
                Proteger contra fraudes e garantir a segurança do website e de seus dados
              </p>
            </div>
          </div>
        </section>

        {/* Tipos de Cookies */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">3. Tipos de Cookies que Utilizamos</h2>

          <div className="space-y-6">
            {/* Cookies Essenciais */}
            <div className="border-l-4 border-primary pl-6">
              <div className="flex items-start gap-3 mb-3">
                <Shield className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold mb-2">3.1. Cookies Estritamente Necessários</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    <strong>Consentimento:</strong> Não requerem consentimento (essenciais ao funcionamento)
                  </p>
                  <p className="text-sm text-muted-foreground mb-3">
                    Estes cookies são essenciais para que você possa navegar pelo website e usar seus recursos. 
                    Sem estes cookies, os serviços que você solicitou não podem ser fornecidos.
                  </p>
                </div>
              </div>
              
              <div className="bg-secondary/50 rounded-lg p-4 mt-3">
                <p className="text-sm font-semibold mb-2">Exemplos de uso:</p>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                  <li>• Manter você logado durante sua sessão</li>
                  <li>• Lembrar informações do formulário de contato</li>
                  <li>• Gerenciar suas preferências de cookies</li>
                  <li>• Garantir segurança e prevenir fraudes</li>
                  <li>• Balanceamento de carga do servidor</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-3">
                  <strong>Duração:</strong> Sessão (deletados ao fechar o navegador) ou persistentes (até 12 meses)
                </p>
              </div>
            </div>

            {/* Cookies de Desempenho */}
            <div className="border-l-4 border-primary pl-6">
              <div className="flex items-start gap-3 mb-3">
                <BarChart className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold mb-2">3.2. Cookies de Desempenho e Análise</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    <strong>Consentimento:</strong> Requerem seu consentimento
                  </p>
                  <p className="text-sm text-muted-foreground mb-3">
                    Estes cookies coletam informações sobre como você usa o website, como quais páginas você visita 
                    e se você encontra erros. Todos os dados coletados são agregados e, portanto, anônimos.
                  </p>
                </div>
              </div>
              
              <div className="bg-secondary/50 rounded-lg p-4 mt-3">
                <p className="text-sm font-semibold mb-2">Exemplos de uso:</p>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                  <li>• Google Analytics - análise de tráfego e comportamento</li>
                  <li>• Contagem de visitantes únicos</li>
                  <li>• Páginas mais e menos visitadas</li>
                  <li>• Tempo médio de permanência no site</li>
                  <li>• Taxa de rejeição e fluxo de navegação</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-3">
                  <strong>Duração:</strong> Até 24 meses
                </p>
              </div>
            </div>

            {/* Cookies de Funcionalidade */}
            <div className="border-l-4 border-primary pl-6">
              <div className="flex items-start gap-3 mb-3">
                <Settings className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold mb-2">3.3. Cookies de Funcionalidade</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    <strong>Consentimento:</strong> Requerem seu consentimento
                  </p>
                  <p className="text-sm text-muted-foreground mb-3">
                    Estes cookies permitem que o website lembre de escolhas que você faz e forneçam recursos 
                    aprimorados e mais personalizados.
                  </p>
                </div>
              </div>
              
              <div className="bg-secondary/50 rounded-lg p-4 mt-3">
                <p className="text-sm font-semibold mb-2">Exemplos de uso:</p>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                  <li>• Lembrar seu idioma preferido</li>
                  <li>• Manter modo escuro/claro ativado</li>
                  <li>• Recordar região ou cidade</li>
                  <li>• Personalizar conteúdo baseado em preferências</li>
                  <li>• Armazenar configurações de acessibilidade</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-3">
                  <strong>Duração:</strong> Até 12 meses
                </p>
              </div>
            </div>

            {/* Cookies de Marketing */}
            <div className="border-l-4 border-primary pl-6">
              <div className="flex items-start gap-3 mb-3">
                <Eye className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold mb-2">3.4. Cookies de Marketing e Publicidade</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    <strong>Consentimento:</strong> Requerem seu consentimento explícito
                  </p>
                  <p className="text-sm text-muted-foreground mb-3">
                    Estes cookies são usados para rastrear visitantes em websites. A intenção é exibir anúncios 
                    que sejam relevantes e atraentes para o usuário individual.
                  </p>
                </div>
              </div>
              
              <div className="bg-secondary/50 rounded-lg p-4 mt-3">
                <p className="text-sm font-semibold mb-2">Exemplos de uso:</p>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                  <li>• Google Ads - remarketing e conversões</li>
                  <li>• Facebook Pixel - anúncios direcionados</li>
                  <li>• LinkedIn Insight Tag - análise de campanhas</li>
                  <li>• Medir eficácia de campanhas publicitárias</li>
                  <li>• Limitar número de vezes que você vê um anúncio</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-3">
                  <strong>Duração:</strong> Até 24 meses
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Cookies de Terceiros */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">4. Cookies de Terceiros</h2>
          
          <p className="text-base text-muted-foreground mb-4 leading-relaxed">
            Além dos nossos próprios cookies, também utilizamos cookies de terceiros para os seguintes propósitos:
          </p>

          <div className="space-y-3">
            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">Google Analytics</h3>
              <p className="text-sm text-muted-foreground mb-2">
                <strong>Finalidade:</strong> Análise de tráfego e comportamento do usuário
              </p>
              <p className="text-sm text-muted-foreground mb-2">
                <strong>Dados coletados:</strong> Páginas visitadas, duração da visita, origem do tráfego, dispositivo utilizado
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Política de privacidade:</strong>{" "}
                <a 
                  href="https://policies.google.com/privacy" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Google Privacy Policy
                </a>
              </p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">Google Ads / AdWords</h3>
              <p className="text-sm text-muted-foreground mb-2">
                <strong>Finalidade:</strong> Remarketing e medição de conversões
              </p>
              <p className="text-sm text-muted-foreground mb-2">
                <strong>Dados coletados:</strong> Interações com anúncios, conversões, público-alvo
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Desativar:</strong>{" "}
                <a 
                  href="https://adssettings.google.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Google Ads Settings
                </a>
              </p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">Facebook Pixel</h3>
              <p className="text-sm text-muted-foreground mb-2">
                <strong>Finalidade:</strong> Rastreamento de conversões e criação de públicos personalizados
              </p>
              <p className="text-sm text-muted-foreground mb-2">
                <strong>Dados coletados:</strong> Eventos do site, comportamento de navegação
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Política de privacidade:</strong>{" "}
                <a 
                  href="https://www.facebook.com/privacy/explanation" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Facebook Data Policy
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* Gerenciar Cookies */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <Settings className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">5. Como Gerenciar e Desativar Cookies</h2>
              <p className="text-base text-muted-foreground leading-relaxed mb-4">
                Você tem o direito de decidir se aceita ou rejeita cookies. Você pode exercer suas preferências 
                de cookies através das seguintes opções:
              </p>
            </div>
          </div>

          <div className="space-y-4 ml-12">
            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">5.1. Painel de Preferências de Cookies</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Quando você visita nosso website pela primeira vez, um banner de cookies é exibido permitindo 
                que você aceite ou personalize suas preferências. Você pode alterar suas preferências a qualquer 
                momento através das configurações de cookies disponíveis no rodapé do site.
              </p>
              <button className="text-sm bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors">
                Gerenciar Preferências de Cookies
              </button>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">5.2. Configurações do Navegador</h3>
              <p className="text-sm text-muted-foreground mb-3">
                A maioria dos navegadores aceita cookies automaticamente, mas você pode alterar as configurações 
                do seu navegador para recusar cookies se preferir. Aqui estão os links para as instruções dos 
                principais navegadores:
              </p>
              <div className="grid md:grid-cols-2 gap-2">
                <a 
                  href="https://support.google.com/chrome/answer/95647" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline"
                >
                  → Google Chrome
                </a>
                <a 
                  href="https://support.mozilla.org/pt-BR/kb/cookies" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline"
                >
                  → Mozilla Firefox
                </a>
                <a 
                  href="https://support.apple.com/pt-br/guide/safari/sfri11471/mac" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline"
                >
                  → Safari
                </a>
                <a 
                  href="https://support.microsoft.com/pt-br/microsoft-edge" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline"
                >
                  → Microsoft Edge
                </a>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                <strong>Nota:</strong> Bloquear cookies pode afetar a funcionalidade do website e impedir que você 
                use todos os seus recursos.
              </p>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">5.3. Desativar Cookies de Publicidade</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Você pode optar por não receber anúncios personalizados através dos seguintes links:
              </p>
              <div className="space-y-2">
                <a 
                  href="https://optout.aboutads.info/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline block"
                >
                  → Digital Advertising Alliance (DAA)
                </a>
                <a 
                  href="https://www.youronlinechoices.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline block"
                >
                  → Your Online Choices (Europa)
                </a>
                <a 
                  href="https://tools.google.com/dlpage/gaoptout" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline block"
                >
                  → Google Analytics Opt-out
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Outras Tecnologias */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">6. Outras Tecnologias de Rastreamento</h2>
          
          <p className="text-base text-muted-foreground mb-4 leading-relaxed">
            Além de cookies, também podemos usar outras tecnologias similares:
          </p>

          <div className="space-y-3">
            <div className="bg-secondary/50 rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">Web Beacons (Pixel Tags)</h3>
              <p className="text-sm text-muted-foreground">
                Pequenas imagens gráficas incorporadas em páginas web ou e-mails que permitem rastrear se você 
                visualizou uma página ou abriu um e-mail.
              </p>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">Local Storage</h3>
              <p className="text-sm text-muted-foreground">
                Tecnologia que permite armazenar dados localmente no seu navegador, similar aos cookies, mas com 
                maior capacidade de armazenamento.
              </p>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">Session Storage</h3>
              <p className="text-sm text-muted-foreground">
                Armazenamento temporário de dados que é deletado quando você fecha a aba ou janela do navegador.
              </p>
            </div>
          </div>
        </section>

        {/* LGPD */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">7. Conformidade com a LGPD</h2>
          
          <p className="text-base text-muted-foreground mb-4 leading-relaxed">
            Esta Política de Cookies está em conformidade com a <strong>Lei nº 13.709/2018 (LGPD)</strong>. 
            Os cookies que coletam dados pessoais são tratados de acordo com nossa{" "}
            <a href="/legal/privacidad" className="text-primary hover:underline">Política de Privacidade</a>.
          </p>

          <div className="bg-primary/10 border border-primary/20 rounded-lg p-5">
            <h3 className="font-semibold text-base mb-3">Seus Direitos sob a LGPD</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Conforme o Art. 18 da LGPD, você tem direito a:
            </p>
            <ul className="text-sm text-muted-foreground space-y-1 ml-4">
              <li>• Confirmar a existência de tratamento de seus dados</li>
              <li>• Acessar seus dados pessoais</li>
              <li>• Solicitar a correção de dados incompletos ou inexatos</li>
              <li>• Solicitar a eliminação de dados tratados com consentimento</li>
              <li>• Revogar seu consentimento a qualquer momento</li>
            </ul>
            <p className="text-sm text-muted-foreground mt-3">
              Para exercer esses direitos, entre em contato com nosso DPO: <strong>dpo@j3consultoria.com.br</strong>
            </p>
          </div>
        </section>

        {/* Alterações */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">8. Alterações nesta Política</h2>
          
          <p className="text-base text-muted-foreground leading-relaxed">
            Podemos atualizar esta Política de Cookies periodicamente para refletir mudanças em nossas práticas 
            ou por razões operacionais, legais ou regulatórias. Notificaremos você sobre alterações significativas 
            através de um aviso em nosso website ou por e-mail. A versão mais recente sempre estará disponível 
            nesta página.
          </p>
        </section>

        {/* Contato */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-6">9. Contato</h2>
          
          <div className="border border-border rounded-lg p-6">
            <p className="text-base text-muted-foreground mb-4 leading-relaxed">
              Se você tiver dúvidas sobre esta Política de Cookies ou sobre como gerenciamos cookies, entre em 
              contato conosco:
            </p>
            
            <div className="bg-muted/50 rounded-lg p-4 space-y-2">
              <p className="text-sm"><strong>J3 Consultoria</strong></p>
              <p className="text-sm">Email: dpo@j3consultoria.com.br</p>
              <p className="text-sm">Telefone: (31) XXXX-XXXX</p>
            </div>
          </div>
        </section>

        {/* Recursos Adicionais */}
        <section>
          <div className="bg-muted/50 border border-border rounded-lg p-5">
            <h3 className="text-base font-bold mb-3">Recursos Adicionais</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>
                Para mais informações sobre cookies e como gerenciá-los, visite:{" "}
                <a 
                  href="https://www.allaboutcookies.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  AllAboutCookies.org
                </a>
              </p>
              <p>
                Para informações sobre a LGPD, visite:{" "}
                <a 
                  href="https://www.gov.br/anpd/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Autoridade Nacional de Proteção de Dados (ANPD)
                </a>
              </p>
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
};

export default PoliticaCookies;