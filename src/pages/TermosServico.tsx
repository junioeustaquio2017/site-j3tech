import React from "react";
import PageLayout from "@/components/layout/PageLayout";
import PageHeader from "@/components/layout/PageHeader";
import { FileText, CheckCircle, XCircle, AlertCircle, Scale, Shield } from "lucide-react";

const TermosServico = () => {
  return (
    <PageLayout>
      <PageHeader
        title="Termos de Serviço"
        description="Condições gerais de uso dos serviços oferecidos pela J3 Consultoria"
        breadcrumbs={[
          { label: "Início", path: "/" },
          { label: "Termos de Serviço" }
        ]}
      />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Última Atualização */}
        <div className="bg-muted/50 border border-border rounded-lg p-5 mb-10">
          <p className="text-sm text-muted-foreground">
            <strong>Última atualização:</strong> {new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Estes Termos de Serviço regulam o uso dos serviços oferecidos pela{" "}
            <strong>J3 Consultoria</strong> (CNPJ: 25.498.024/0001-43), empresa especializada em desenvolvimento 
            de software e consultoria tecnológica.
          </p>
        </div>

        {/* Introdução */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <FileText className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">1. Aceitação dos Termos</h2>
              <p className="text-base text-muted-foreground leading-relaxed mb-3">
                Ao acessar nosso website, contratar nossos serviços ou utilizar qualquer solução desenvolvida pela 
                J3 Consultoria, você concorda em cumprir e estar vinculado a estes Termos de Serviço.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                Se você não concorda com qualquer parte destes termos, não deve utilizar nossos serviços. 
                Recomendamos a leitura atenta deste documento antes de iniciar qualquer relação comercial conosco.
              </p>
            </div>
          </div>
        </section>

        {/* Definições */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">2. Definições</h2>
          <div className="space-y-3">
            <div className="border-l-4 border-primary pl-4 py-2">
              <p className="text-sm">
                <strong>"Serviços":</strong> Todos os serviços de consultoria, desenvolvimento de software, 
                implementação de sistemas, automação de processos e demais soluções tecnológicas oferecidas pela J3 Consultoria
              </p>
            </div>
            <div className="border-l-4 border-primary pl-4 py-2">
              <p className="text-sm">
                <strong>"Cliente":</strong> Pessoa física ou jurídica que contrata os serviços da J3 Consultoria
              </p>
            </div>
            <div className="border-l-4 border-primary pl-4 py-2">
              <p className="text-sm">
                <strong>"Plataforma":</strong> Website, aplicativos e sistemas desenvolvidos e/ou mantidos pela J3 Consultoria
              </p>
            </div>
            <div className="border-l-4 border-primary pl-4 py-2">
              <p className="text-sm">
                <strong>"Conteúdo":</strong> Textos, imagens, códigos, documentações e demais materiais fornecidos 
                pelos serviços
              </p>
            </div>
          </div>
        </section>

        {/* Serviços Oferecidos */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">3. Descrição dos Serviços</h2>
          
          <div className="space-y-4">
            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">3.1. Desenvolvimento de Software</h3>
              <p className="text-sm text-muted-foreground mb-2">
                Criação de soluções personalizadas, sistemas web, aplicativos e integrações de acordo com as 
                especificações acordadas em contrato.
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                <li>• Desenvolvimento sob medida</li>
                <li>• Sistemas web responsivos</li>
                <li>• APIs e integrações</li>
                <li>• Manutenção e suporte técnico</li>
              </ul>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">3.2. Consultoria Tecnológica</h3>
              <p className="text-sm text-muted-foreground mb-2">
                Análise, planejamento e orientação estratégica para implementação de soluções tecnológicas.
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                <li>• Análise de processos</li>
                <li>• Arquitetura de sistemas</li>
                <li>• Estratégia de transformação digital</li>
                <li>• Otimização de recursos tecnológicos</li>
              </ul>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">3.3. Automação de Processos</h3>
              <p className="text-sm text-muted-foreground mb-2">
                Implementação de soluções para automatizar tarefas repetitivas e otimizar fluxos de trabalho.
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                <li>• RPA (Robotic Process Automation)</li>
                <li>• Integração de sistemas</li>
                <li>• Workflows automatizados</li>
                <li>• Agentes inteligentes com IA</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Contratação */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">4. Contratação e Pagamento</h2>
          
          <div className="space-y-4">
            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">4.1. Formalização do Contrato</h3>
              <p className="text-sm text-muted-foreground">
                A contratação dos serviços é formalizada mediante assinatura de Proposta Comercial ou Contrato 
                específico, que detalha escopo, prazos, valores e condições de pagamento. O contrato formalizado 
                prevalece sobre estes Termos Gerais em caso de divergência.
              </p>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">4.2. Valores e Formas de Pagamento</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Os valores dos serviços são estabelecidos na proposta comercial ou contrato específico. Aceitamos:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                <li>• Transferência bancária (PIX, TED, DOC)</li>
                <li>• Boleto bancário</li>
                <li>• Cartão de crédito (mediante análise)</li>
              </ul>
              <p className="text-sm text-muted-foreground mt-3">
                O não pagamento dentro do prazo estabelecido pode resultar em suspensão dos serviços e cobrança 
                de juros de mora de 1% ao mês e multa de 2% sobre o valor devido, conforme previsto no 
                <strong> Art. 52 da Lei nº 8.078/1990 (Código de Defesa do Consumidor)</strong>.
              </p>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">4.3. Política de Reembolso</h3>
              <p className="text-sm text-muted-foreground">
                Serviços de consultoria e desenvolvimento sob medida não são passíveis de reembolso após o início 
                da execução, salvo acordo específico em contrário. Em caso de impossibilidade de prestação do 
                serviço pela J3 Consultoria, os valores pagos serão devolvidos integralmente.
              </p>
            </div>
          </div>
        </section>

        {/* Obrigações */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">5. Obrigações das Partes</h2>

          <div className="space-y-6">
            <div>
              <div className="flex items-start gap-3 mb-4">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <h3 className="text-lg font-semibold">5.1. Obrigações da J3 Consultoria</h3>
              </div>
              <div className="ml-9 space-y-2">
                <p className="text-sm text-muted-foreground">✓ Prestar os serviços conforme especificações contratuais</p>
                <p className="text-sm text-muted-foreground">✓ Manter confidencialidade das informações do cliente</p>
                <p className="text-sm text-muted-foreground">✓ Cumprir prazos acordados ou informar sobre eventuais atrasos</p>
                <p className="text-sm text-muted-foreground">✓ Fornecer suporte técnico conforme previsto em contrato</p>
                <p className="text-sm text-muted-foreground">✓ Seguir as melhores práticas de desenvolvimento de software</p>
                <p className="text-sm text-muted-foreground">✓ Proteger dados pessoais conforme LGPD (Lei nº 13.709/2018)</p>
              </div>
            </div>

            <div>
              <div className="flex items-start gap-3 mb-4">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <h3 className="text-lg font-semibold">5.2. Obrigações do Cliente</h3>
              </div>
              <div className="ml-9 space-y-2">
                <p className="text-sm text-muted-foreground">✓ Fornecer informações necessárias para execução dos serviços</p>
                <p className="text-sm text-muted-foreground">✓ Efetuar pagamentos nos prazos acordados</p>
                <p className="text-sm text-muted-foreground">✓ Responder solicitações em tempo hábil</p>
                <p className="text-sm text-muted-foreground">✓ Validar entregas conforme cronograma estabelecido</p>
                <p className="text-sm text-muted-foreground">✓ Manter ambiente técnico adequado quando aplicável</p>
                <p className="text-sm text-muted-foreground">✓ Utilizar os serviços de forma lícita e ética</p>
              </div>
            </div>
          </div>
        </section>

        {/* Propriedade Intelectual */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <Shield className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">6. Propriedade Intelectual</h2>
            </div>
          </div>

          <div className="space-y-4">
            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">6.1. Direitos Autorais</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Conforme a <strong>Lei nº 9.609/1998 (Lei do Software)</strong> e <strong>Lei nº 9.610/1998 
                (Lei de Direitos Autorais)</strong>, todos os direitos de propriedade intelectual sobre o código-fonte, 
                documentações e materiais desenvolvidos são regidos pelas condições específicas de cada contrato.
              </p>
              <p className="text-sm text-muted-foreground">
                Salvo disposição contrária em contrato específico, o cliente recebe licença de uso do software 
                desenvolvido, permanecendo os direitos autorais com a J3 Consultoria.
              </p>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">6.2. Materiais de Terceiros</h3>
              <p className="text-sm text-muted-foreground">
                Bibliotecas, frameworks e componentes de terceiros utilizados no desenvolvimento estão sujeitos 
                às suas respectivas licenças. A J3 Consultoria garante o uso de componentes com licenças compatíveis 
                com o uso comercial.
              </p>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">6.3. Marcas e Logos</h3>
              <p className="text-sm text-muted-foreground">
                Todas as marcas, logos e elementos visuais da J3 Consultoria são protegidos por direitos autorais 
                e marcários, sendo proibida sua reprodução sem autorização prévia e expressa.
              </p>
            </div>
          </div>
        </section>

        {/* Confidencialidade */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">7. Confidencialidade</h2>
          
          <p className="text-base text-muted-foreground mb-4 leading-relaxed">
            Ambas as partes se comprometem a manter sigilo sobre informações confidenciais compartilhadas durante 
            a prestação dos serviços, incluindo, mas não se limitando a:
          </p>

          <div className="grid md:grid-cols-2 gap-3">
            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-sm">• Dados técnicos e operacionais</p>
            </div>
            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-sm">• Estratégias de negócio</p>
            </div>
            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-sm">• Informações financeiras</p>
            </div>
            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-sm">• Código-fonte e documentações</p>
            </div>
            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-sm">• Processos internos</p>
            </div>
            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-sm">• Dados pessoais de clientes</p>
            </div>
          </div>

          <div className="mt-6 bg-primary/10 border border-primary/20 rounded-lg p-4">
            <p className="text-sm text-muted-foreground">
              <strong>Exceções:</strong> A obrigação de confidencialidade não se aplica a informações que: 
              (a) sejam de domínio público; (b) sejam exigidas por lei ou ordem judicial; (c) já sejam conhecidas 
              pela parte receptora antes da divulgação.
            </p>
          </div>
        </section>

        {/* Limitação de Responsabilidade */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <AlertCircle className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">8. Limitação de Responsabilidade</h2>
            </div>
          </div>

          <div className="space-y-4">
            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">8.1. Garantias Limitadas</h3>
              <p className="text-sm text-muted-foreground">
                A J3 Consultoria se compromete a prestar serviços de qualidade, seguindo as melhores práticas do 
                mercado. No entanto, não garantimos que os sistemas desenvolvidos serão totalmente livres de erros 
                ou que funcionarão ininterruptamente, considerando a natureza complexa do desenvolvimento de software.
              </p>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">8.2. Exclusão de Danos Indiretos</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Na máxima extensão permitida pela lei, a J3 Consultoria não será responsável por:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                <li>• Lucros cessantes ou perda de oportunidades de negócio</li>
                <li>• Danos indiretos, incidentais ou consequenciais</li>
                <li>• Perda de dados não causada por negligência da J3 Consultoria</li>
                <li>• Uso inadequado dos sistemas pelo cliente ou terceiros</li>
                <li>• Problemas causados por infraestrutura não gerenciada pela J3 Consultoria</li>
              </ul>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">8.3. Limite de Responsabilidade</h3>
              <p className="text-sm text-muted-foreground">
                Salvo disposição contrária em contrato específico, a responsabilidade total da J3 Consultoria em 
                relação aos serviços prestados está limitada ao valor total pago pelo cliente nos 12 meses anteriores 
                ao evento que deu origem à reclamação.
              </p>
            </div>
          </div>
        </section>

        {/* Suspensão e Rescisão */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <XCircle className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">9. Suspensão e Rescisão</h2>
            </div>
          </div>

          <div className="space-y-4">
            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">9.1. Suspensão dos Serviços</h3>
              <p className="text-sm text-muted-foreground mb-2">
                A J3 Consultoria pode suspender temporariamente os serviços nas seguintes situações:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                <li>• Inadimplência por período superior a 15 dias</li>
                <li>• Uso inadequado que viole estes termos</li>
                <li>• Manutenções emergenciais necessárias</li>
                <li>• Determinação judicial</li>
              </ul>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">9.2. Rescisão por Qualquer Parte</h3>
              <p className="text-sm text-muted-foreground">
                Qualquer parte pode rescindir o contrato mediante notificação prévia conforme estabelecido em 
                contrato específico. Em caso de rescisão antecipada pelo cliente, os valores pagos por serviços 
                já executados não serão reembolsados.
              </p>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">9.3. Rescisão por Justa Causa</h3>
              <p className="text-sm text-muted-foreground mb-2">
                Qualquer parte pode rescindir imediatamente o contrato, sem aviso prévio, nas seguintes situações:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                <li>• Violação material destes termos ou do contrato específico</li>
                <li>• Inadimplência superior a 30 dias</li>
                <li>• Conduta ilegal ou antiética</li>
                <li>• Quebra de confidencialidade</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Lei Aplicável */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <Scale className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">10. Lei Aplicável e Foro</h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                Estes Termos de Serviço são regidos pelas leis da República Federativa do Brasil. Quaisquer disputas 
                ou controvérsias oriundas destes termos ou da prestação dos serviços serão submetidas ao Foro da 
                Comarca de <strong>Belo Horizonte, Estado de Minas Gerais</strong>, com exclusão de qualquer outro, 
                por mais privilegiado que seja.
              </p>
            </div>
          </div>
        </section>

        {/* Disposições Gerais */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">11. Disposições Gerais</h2>

          <div className="space-y-4">
            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">11.1. Alterações dos Termos</h3>
              <p className="text-sm text-muted-foreground">
                A J3 Consultoria reserva-se o direito de alterar estes Termos de Serviço a qualquer momento. 
                Alterações significativas serão comunicadas por e-mail ou através de aviso no website com antecedência 
                mínima de 30 dias. O uso continuado dos serviços após as alterações constitui aceitação dos novos termos.
              </p>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">11.2. Integralidade do Acordo</h3>
              <p className="text-sm text-muted-foreground">
                Estes Termos, juntamente com a Política de Privacidade e contratos específicos, constituem o acordo 
                integral entre as partes e substituem todos os acordos anteriores, verbais ou escritos.
              </p>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">11.3. Cessão</h3>
              <p className="text-sm text-muted-foreground">
                O cliente não pode ceder ou transferir seus direitos ou obrigações sob estes termos sem o 
                consentimento prévio e por escrito da J3 Consultoria.
              </p>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">11.4. Nulidade Parcial</h3>
              <p className="text-sm text-muted-foreground">
                Se qualquer disposição destes termos for considerada inválida ou inexequível, as demais disposições 
                permanecerão em pleno vigor e efeito.
              </p>
            </div>

            <div className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-3">11.5. Força Maior</h3>
              <p className="text-sm text-muted-foreground">
                Nenhuma parte será responsável por descumprimento de obrigações causado por eventos de força maior, 
                incluindo, mas não limitado a: desastres naturais, guerras, greves, pandemias, falhas em 
                infraestrutura de terceiros ou qualquer evento fora do controle razoável das partes.
              </p>
            </div>
          </div>
        </section>

        {/* Contato */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-6">12. Contato</h2>
          
          <div className="border border-border rounded-lg p-6">
            <p className="text-base text-muted-foreground mb-4 leading-relaxed">
              Para questões relacionadas a estes Termos de Serviço, entre em contato conosco:
            </p>
            
            <div className="bg-muted/50 rounded-lg p-4 space-y-2">
              <p className="text-sm"><strong>J3 Consultoria</strong></p>
              <p className="text-sm">CNPJ: 25.498.024/0001-43</p>
              <p className="text-sm">Email: contato@j3consultoria.com.br</p>
              <p className="text-sm">Atendimento: Segunda a Sexta, 9h às 18h</p>
            </div>
          </div>
        </section>

        {/* Referências Legais */}
        <section>
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-5">
            <h3 className="text-base font-bold mb-3">Referências Legais</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>• <strong>Lei nº 8.078/1990</strong> - Código de Defesa do Consumidor</p>
              <p>• <strong>Lei nº 9.609/1998</strong> - Lei do Software</p>
              <p>• <strong>Lei nº 9.610/1998</strong> - Lei de Direitos Autorais</p>
              <p>• <strong>Lei nº 13.709/2018</strong> - Lei Geral de Proteção de Dados (LGPD)</p>
              <p>• <strong>Lei nº 10.406/2002</strong> - Código Civil Brasileiro</p>
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
};

export default TermosServico;