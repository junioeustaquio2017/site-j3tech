import React from "react";
import PageLayout from "@/components/layout/PageLayout";
import PageHeader from "@/components/layout/PageHeader";
import { Shield, Eye, Database, Users, Share2, Cookie, Mail, AlertTriangle } from "lucide-react";

const PoliticaPrivacidade = () => {
  return (
    <PageLayout>
      <PageHeader
        title="Política de Privacidade"
        description="Informações sobre como coletamos, usamos, armazenamos e protegemos seus dados pessoais"
        breadcrumbs={[
          { label: "Início", path: "/" },
          { label: "Política de Privacidade" }
        ]}
      />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Última Atualização */}
        <div className="bg-muted/50 border border-border rounded-lg p-5 mb-10">
          <p className="text-sm text-muted-foreground">
            <strong>Última atualização:</strong> {new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Esta Política de Privacidade está em conformidade com a Lei nº 13.709/2018 (LGPD) e descreve como a 
            <strong> J3 Consultoria</strong> (CNPJ: 25.498.024/0001-43) trata os dados pessoais coletados.
          </p>
        </div>

        {/* Introdução */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <Shield className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">1. Introdução e Compromisso</h2>
              <p className="text-base text-muted-foreground leading-relaxed mb-3">
                A J3 Consultoria respeita a privacidade de seus clientes, parceiros e visitantes. Esta Política de 
                Privacidade foi elaborada em conformidade com a <strong>Lei Geral de Proteção de Dados (Lei nº 13.709/2018)</strong> 
                e explica de forma transparente como coletamos, usamos, compartilhamos e protegemos suas informações pessoais.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                Ao utilizar nossos serviços, você concorda com as práticas descritas nesta política. Caso não concorde, 
                solicitamos que não utilize nossos serviços.
              </p>
            </div>
          </div>
        </section>

        {/* Definições */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">2. Definições Importantes</h2>
          <div className="space-y-3">
            <div className="border-l-4 border-primary pl-4 py-2">
              <p className="text-sm">
                <strong>Dados Pessoais:</strong> Informação relacionada a pessoa natural identificada ou identificável 
                (Art. 5º, I da LGPD)
              </p>
            </div>
            <div className="border-l-4 border-primary pl-4 py-2">
              <p className="text-sm">
                <strong>Titular:</strong> Pessoa natural a quem se referem os dados pessoais que são objeto de tratamento 
                (Art. 5º, V da LGPD)
              </p>
            </div>
            <div className="border-l-4 border-primary pl-4 py-2">
              <p className="text-sm">
                <strong>Controlador:</strong> Pessoa natural ou jurídica, de direito público ou privado, a quem competem 
                as decisões referentes ao tratamento de dados pessoais (Art. 5º, VI da LGPD)
              </p>
            </div>
            <div className="border-l-4 border-primary pl-4 py-2">
              <p className="text-sm">
                <strong>Tratamento:</strong> Toda operação realizada com dados pessoais, como coleta, produção, recepção, 
                classificação, utilização, acesso, reprodução, transmissão, distribuição, processamento, arquivamento, 
                armazenamento, eliminação, avaliação ou controle da informação, modificação, comunicação, transferência, 
                difusão ou extração (Art. 5º, X da LGPD)
              </p>
            </div>
          </div>
        </section>

        {/* Dados Coletados */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <Database className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">3. Dados Pessoais Coletados</h2>
              <p className="text-base text-muted-foreground mb-4 leading-relaxed">
                Coletamos diferentes categorias de dados pessoais, dependendo da sua interação com nossos serviços:
              </p>
            </div>
          </div>

          <div className="space-y-4 ml-12">
            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">3.1. Dados de Identificação</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Nome completo</li>
                <li>• CPF ou CNPJ</li>
                <li>• RG</li>
                <li>• Data de nascimento</li>
                <li>• Nacionalidade</li>
              </ul>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">3.2. Dados de Contato</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Endereço de e-mail</li>
                <li>• Telefone (fixo e celular)</li>
                <li>• Endereço residencial ou comercial</li>
                <li>• CEP</li>
              </ul>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">3.3. Dados Profissionais</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Cargo ou função</li>
                <li>• Empresa onde trabalha</li>
                <li>• Área de atuação</li>
                <li>• Informações profissionais relevantes para prestação de serviços</li>
              </ul>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">3.4. Dados de Navegação</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Endereço IP</li>
                <li>• Tipo de navegador</li>
                <li>• Páginas visitadas</li>
                <li>• Tempo de permanência no site</li>
                <li>• Dispositivo utilizado</li>
                <li>• Sistema operacional</li>
              </ul>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">3.5. Dados Contratuais e Financeiros</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Informações sobre serviços contratados</li>
                <li>• Histórico de transações</li>
                <li>• Formas de pagamento (sem dados completos de cartão)</li>
                <li>• Notas fiscais e recibos</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Finalidades */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <Eye className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">4. Finalidades do Tratamento</h2>
              <p className="text-base text-muted-foreground mb-4 leading-relaxed">
                Em conformidade com o <strong>princípio da finalidade (Art. 6º, I da LGPD)</strong>, tratamos seus dados 
                pessoais para os seguintes propósitos específicos e legítimos:
              </p>
            </div>
          </div>

          <div className="grid gap-3 ml-12">
            <div className="bg-secondary/50 rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">4.1. Prestação de Serviços</h3>
              <p className="text-sm text-muted-foreground">
                Execução de contratos de consultoria, desenvolvimento de software e demais serviços oferecidos
              </p>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">4.2. Comunicação</h3>
              <p className="text-sm text-muted-foreground">
                Responder solicitações, enviar informações sobre serviços, atualizações e comunicações importantes
              </p>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">4.3. Melhoria de Serviços</h3>
              <p className="text-sm text-muted-foreground">
                Análise de uso, desenvolvimento de novos recursos e aprimoramento da experiência do usuário
              </p>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">4.4. Marketing e Relacionamento</h3>
              <p className="text-sm text-muted-foreground">
                Envio de newsletters, materiais informativos e ofertas de serviços (mediante consentimento)
              </p>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">4.5. Cumprimento de Obrigações Legais</h3>
              <p className="text-sm text-muted-foreground">
                Atendimento a requisições de autoridades, cumprimento de obrigações fiscais e tributárias
              </p>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">4.6. Segurança</h3>
              <p className="text-sm text-muted-foreground">
                Prevenção de fraudes, proteção contra ataques cibernéticos e garantia da segurança dos sistemas
              </p>
            </div>
          </div>
        </section>

        {/* Bases Legais */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">5. Bases Legais para o Tratamento</h2>
          <p className="text-base text-muted-foreground mb-4 leading-relaxed">
            Conforme o <strong>Art. 7º da LGPD</strong>, fundamentamos o tratamento de dados nas seguintes bases legais:
          </p>

          <div className="space-y-3">
            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">
                <span className="text-primary">Art. 7º, I -</span> Consentimento
              </h3>
              <p className="text-sm text-muted-foreground">
                Para ações de marketing, newsletters e outras comunicações não essenciais, mediante consentimento 
                expresso e específico do titular
              </p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">
                <span className="text-primary">Art. 7º, V -</span> Execução de Contrato
              </h3>
              <p className="text-sm text-muted-foreground">
                Para prestação de serviços contratados e execução de procedimentos preliminares relacionados a 
                contratos dos quais o titular seja parte
              </p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">
                <span className="text-primary">Art. 7º, VI -</span> Exercício Regular de Direitos
              </h3>
              <p className="text-sm text-muted-foreground">
                Para exercício regular de direitos em processo judicial, administrativo ou arbitral
              </p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">
                <span className="text-primary">Art. 7º, IX -</span> Legítimo Interesse
              </h3>
              <p className="text-sm text-muted-foreground">
                Para atender aos interesses legítimos do controlador ou de terceiros, respeitados os direitos e 
                liberdades fundamentais do titular
              </p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">
                <span className="text-primary">Art. 7º, II -</span> Cumprimento de Obrigação Legal
              </h3>
              <p className="text-sm text-muted-foreground">
                Para cumprimento de obrigação legal ou regulatória pelo controlador
              </p>
            </div>
          </div>
        </section>

        {/* Compartilhamento */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <Share2 className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">6. Compartilhamento de Dados</h2>
              <p className="text-base text-muted-foreground mb-4 leading-relaxed">
                Seus dados pessoais podem ser compartilhados nas seguintes situações, sempre respeitando os 
                <strong> princípios da necessidade e adequação (Art. 6º, II e III da LGPD)</strong>:
              </p>
            </div>
          </div>

          <div className="space-y-3 ml-12">
            <div className="border-l-4 border-primary pl-4 py-2">
              <h3 className="font-semibold text-base mb-1">Prestadores de Serviço</h3>
              <p className="text-sm text-muted-foreground">
                Empresas terceirizadas que prestam serviços em nosso nome (hospedagem, processamento de pagamentos, 
                e-mail marketing), mediante acordos de confidencialidade
              </p>
            </div>

            <div className="border-l-4 border-primary pl-4 py-2">
              <h3 className="font-semibold text-base mb-1">Parceiros Comerciais</h3>
              <p className="text-sm text-muted-foreground">
                Quando necessário para execução de projetos conjuntos, mediante consentimento ou legítimo interesse
              </p>
            </div>

            <div className="border-l-4 border-primary pl-4 py-2">
              <h3 className="font-semibold text-base mb-1">Autoridades e Órgãos Governamentais</h3>
              <p className="text-sm text-muted-foreground">
                Quando exigido por lei, ordem judicial ou requisição de autoridade competente
              </p>
            </div>

            <div className="border-l-4 border-primary pl-4 py-2">
              <h3 className="font-semibold text-base mb-1">Sucessores Empresariais</h3>
              <p className="text-sm text-muted-foreground">
                Em caso de fusão, aquisição, reorganização ou venda de ativos
              </p>
            </div>
          </div>

          <div className="mt-6 ml-12 bg-primary/10 border border-primary/20 rounded-lg p-4">
            <p className="text-sm font-semibold mb-2">Importante:</p>
            <p className="text-sm text-muted-foreground">
              Não vendemos, alugamos ou comercializamos seus dados pessoais para terceiros para fins de marketing 
              sem o seu consentimento explícito.
            </p>
          </div>
        </section>

        {/* Cookies */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <Cookie className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">7. Cookies e Tecnologias Similares</h2>
              <p className="text-base text-muted-foreground mb-4 leading-relaxed">
                Utilizamos cookies e tecnologias similares para melhorar sua experiência em nosso site:
              </p>
            </div>
          </div>

          <div className="ml-12 space-y-4">
            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">Cookies Essenciais</h3>
              <p className="text-sm text-muted-foreground">
                Necessários para o funcionamento básico do site (navegação, acesso a áreas seguras)
              </p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">Cookies de Desempenho</h3>
              <p className="text-sm text-muted-foreground">
                Coletam informações sobre como você utiliza o site para melhorarmos sua performance
              </p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">Cookies de Funcionalidade</h3>
              <p className="text-sm text-muted-foreground">
                Permitem que o site se lembre de escolhas que você faz (idioma, região)
              </p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">Cookies de Marketing</h3>
              <p className="text-sm text-muted-foreground">
                Utilizados para apresentar anúncios relevantes (requerem seu consentimento)
              </p>
            </div>

            <p className="text-sm text-muted-foreground mt-4">
              Você pode gerenciar suas preferências de cookies através das configurações do seu navegador. 
              Para mais detalhes, consulte nossa <a href="/legal/cookies" className="text-primary hover:underline">Política de Cookies</a>.
            </p>
          </div>
        </section>

        {/* Armazenamento */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">8. Armazenamento e Retenção de Dados</h2>
          
          <div className="space-y-4">
            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">8.1. Período de Retenção</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Conforme o <strong>Art. 15 da LGPD</strong>, os dados pessoais são mantidos pelo tempo necessário 
                para as finalidades informadas, respeitando o prazo de:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                <li>• Dados contratuais: durante a vigência do contrato + 5 anos (prazo prescricional)</li>
                <li>• Dados fiscais: 5 anos (obrigação legal tributária)</li>
                <li>• Dados de marketing: até revogação do consentimento</li>
                <li>• Dados de navegação: até 6 meses, salvo obrigação legal</li>
              </ul>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">8.2. Eliminação de Dados</h3>
              <p className="text-sm text-muted-foreground">
                Ao término do período de retenção, ou mediante solicitação do titular (quando aplicável), os dados 
                são eliminados de forma segura e irreversível, conforme <strong>Art. 16 da LGPD</strong>.
              </p>
            </div>
          </div>
        </section>

        {/* Segurança */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <Shield className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">9. Segurança da Informação</h2>
              <p className="text-base text-muted-foreground mb-4 leading-relaxed">
                Em conformidade com o <strong>Art. 46 da LGPD</strong>, adotamos medidas de segurança técnicas e 
                administrativas para proteger seus dados contra acessos não autorizados, perda, alteração ou destruição:
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 ml-12">
            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">🔒 Criptografia</h3>
              <p className="text-sm text-muted-foreground">
                SSL/TLS para transmissão e criptografia AES para armazenamento
              </p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">🛡️ Firewall</h3>
              <p className="text-sm text-muted-foreground">
                Proteção contra acessos não autorizados e ataques externos
              </p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">👥 Controle de Acesso</h3>
              <p className="text-sm text-muted-foreground">
                Acesso restrito baseado em função e necessidade
              </p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">📊 Monitoramento</h3>
              <p className="text-sm text-muted-foreground">
                Logs de atividades e detecção de anomalias
              </p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">🔄 Backups</h3>
              <p className="text-sm text-muted-foreground">
                Cópias de segurança regulares e plano de recuperação
              </p>
            </div>

            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">📚 Treinamento</h3>
              <p className="text-sm text-muted-foreground">
                Capacitação contínua da equipe em segurança da informação
              </p>
            </div>
          </div>
        </section>

        {/* Incidentes */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <AlertTriangle className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">10. Notificação de Incidentes</h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                Em caso de incidente de segurança que possa acarretar risco ou dano relevante, conforme 
                <strong> Art. 48 da LGPD</strong>, comunicaremos à ANPD e aos titulares afetados em prazo razoável, 
                informando:
              </p>
            </div>
          </div>

          <div className="ml-12 space-y-2">
            <p className="text-sm text-muted-foreground">✓ Natureza dos dados afetados</p>
            <p className="text-sm text-muted-foreground">✓ Informações sobre os titulares envolvidos</p>
            <p className="text-sm text-muted-foreground">✓ Medidas técnicas e de segurança adotadas</p>
            <p className="text-sm text-muted-foreground">✓ Riscos relacionados ao incidente</p>
            <p className="text-sm text-muted-foreground">✓ Motivos da demora na comunicação (se aplicável)</p>
            <p className="text-sm text-muted-foreground">✓ Medidas para reverter ou mitigar efeitos</p>
          </div>
        </section>

        {/* Direitos */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <Users className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">11. Seus Direitos como Titular</h2>
              <p className="text-base text-muted-foreground mb-4 leading-relaxed">
                Conforme o <strong>Art. 18 da LGPD</strong>, você tem os seguintes direitos em relação aos seus dados:
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-3 ml-12">
            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-sm font-semibold mb-1">Confirmação de Tratamento</p>
              <p className="text-xs text-muted-foreground">Saber se tratamos seus dados</p>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-sm font-semibold mb-1">Acesso aos Dados</p>
              <p className="text-xs text-muted-foreground">Visualizar seus dados pessoais</p>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-sm font-semibold mb-1">Correção</p>
              <p className="text-xs text-muted-foreground">Atualizar dados incompletos ou incorretos</p>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-sm font-semibold mb-1">Anonimização ou Bloqueio</p>
              <p className="text-xs text-muted-foreground">Solicitar anonimização de dados desnecessários</p>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-sm font-semibold mb-1">Eliminação</p>
              <p className="text-xs text-muted-foreground">Excluir dados tratados com consentimento</p>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-sm font-semibold mb-1">Portabilidade</p>
              <p className="text-xs text-muted-foreground">Transferir dados para outro fornecedor</p>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-sm font-semibold mb-1">Informação sobre Compartilhamento</p>
              <p className="text-xs text-muted-foreground">Saber com quem compartilhamos seus dados</p>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-sm font-semibold mb-1">Revogação de Consentimento</p>
              <p className="text-xs text-muted-foreground">Retirar consentimento a qualquer momento</p>
            </div>
          </div>

          <div className="mt-6 ml-12 border border-border rounded-lg p-5">
            <h3 className="font-semibold text-base mb-3">Como Exercer Seus Direitos</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Para exercer qualquer um destes direitos, entre em contato com nosso Encarregado de Proteção de Dados (DPO):
            </p>
            <div className="bg-muted/50 rounded p-3">
              <p className="text-sm"><strong>Email:</strong> dpo@j3consultoria.com.br</p>
              <p className="text-sm mt-1"><strong>Prazo de resposta:</strong> até 15 dias corridos</p>
            </div>
          </div>
        </section>

        {/* Transferência Internacional */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">12. Transferência Internacional de Dados</h2>
          <p className="text-base text-muted-foreground mb-4 leading-relaxed">
            Alguns dos nossos prestadores de serviço podem estar localizados fora do Brasil. Quando houver 
            transferência internacional de dados, conforme <strong>Art. 33 da LGPD</strong>, garantimos que:
          </p>
          <ul className="text-sm text-muted-foreground space-y-2 ml-6">
            <li>✓ Os países destinatários possuem nível de proteção adequado</li>
            <li>✓ Utilizamos cláusulas contratuais específicas para proteção de dados</li>
            <li>✓ Garantimos que os dados recebem o mesmo nível de proteção da LGPD</li>
          </ul>
        </section>

        {/* Menores */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">13. Proteção de Dados de Crianças e Adolescentes</h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Em conformidade com o <strong>Art. 14 da LGPD</strong>, o tratamento de dados pessoais de crianças e 
            adolescentes deve ser realizado no melhor interesse da criança. Caso nossos serviços sejam direcionados 
            a menores de 18 anos, solicitamos o consentimento específico e destacado de pelo menos um dos pais ou 
            responsável legal.
          </p>
        </section>

        {/* Contato DPO */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <Mail className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">14. Encarregado de Proteção de Dados (DPO)</h2>
              <p className="text-base text-muted-foreground mb-4 leading-relaxed">
                Conforme <strong>Art. 41 da LGPD</strong>, designamos um Encarregado de Proteção de Dados para 
                ser o canal de comunicação entre a J3 Consultoria, os titulares de dados e a ANPD:
              </p>
            </div>
          </div>

          <div className="ml-12 border border-border rounded-lg p-6 bg-muted/30">
            <h3 className="font-semibold text-lg mb-4">Contato do DPO</h3>
            <div className="space-y-2">
              <p className="text-sm"><strong>Email:</strong> dpo@j3consultoria.com.br</p>
              <p className="text-sm"><strong>Responsabilidades:</strong></p>
              <ul className="text-sm text-muted-foreground ml-4 space-y-1 mt-2">
                <li>• Aceitar reclamações e comunicações dos titulares</li>
                <li>• Prestar esclarecimentos e adotar providências</li>
                <li>• Receber comunicações da ANPD e adotar providências</li>
                <li>• Orientar funcionários e contratados sobre práticas de proteção de dados</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Alterações */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">15. Alterações nesta Política</h2>
          <p className="text-base text-muted-foreground leading-relaxed mb-3">
            Esta Política de Privacidade pode ser atualizada periodicamente para refletir mudanças em nossas práticas, 
            serviços ou requisitos legais. As alterações significativas serão comunicadas através de:
          </p>
          <ul className="text-sm text-muted-foreground space-y-1 ml-6">
            <li>• Notificação por e-mail</li>
            <li>• Aviso destacado em nosso site</li>
            <li>• Atualização da data de "Última atualização" no topo desta página</li>
          </ul>
        </section>

        {/* Lei Aplicável */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">16. Lei Aplicável e Jurisdição</h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Esta Política de Privacidade é regida pela legislação brasileira, especialmente pela Lei nº 13.709/2018 
            (LGPD), e quaisquer disputas relacionadas serão submetidas ao foro da comarca de Belo Horizonte/MG.
          </p>
        </section>

        {/* Referências Legais */}
        <section>
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-5">
            <h3 className="text-base font-bold mb-3">Referências Legais</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>
                <strong>Lei Geral de Proteção de Dados (LGPD)</strong> - Lei nº 13.709, de 14 de agosto de 2018
              </p>
              <p>
                Disponível em:{" "}
                <a 
                  href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Portal da Legislação
                </a>
              </p>
              <p className="mt-3">
                <strong>Autoridade Nacional de Proteção de Dados (ANPD)</strong>
              </p>
              <p>
                Website:{" "}
                <a 
                  href="https://www.gov.br/anpd/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  www.gov.br/anpd
                </a>
              </p>
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
};

export default PoliticaPrivacidade;