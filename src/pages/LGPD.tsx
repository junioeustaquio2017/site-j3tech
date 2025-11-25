import React from "react";
import PageLayout from "@/components/layout/PageLayout";
import PageHeader from "@/components/layout/PageHeader";
import { Shield, Lock, Users, FileText, AlertCircle, CheckCircle } from "lucide-react";

const LGPD = () => {
  return (
    <PageLayout>
      <PageHeader
        title="Conformidade com a LGPD"
        description="Nosso compromisso com a proteção de dados pessoais em conformidade com a Lei Geral de Proteção de Dados"
        breadcrumbs={[
          { label: "Início", path: "/" },
          { label: "Conformidade LGPD" }
        ]}
      />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Introduction */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <Shield className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">Nossa Política de Conformidade</h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                A J3 Consultoria está totalmente comprometida com a proteção de dados pessoais e atua em estrita conformidade 
                com a <strong>Lei nº 13.709/2018 (Lei Geral de Proteção de Dados - LGPD)</strong>, que estabelece as diretrizes 
                para o tratamento de dados pessoais no Brasil.
              </p>
            </div>
          </div>
        </section>

        {/* Princípios LGPD */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Princípios que Seguimos</h2>
          <div className="space-y-4">
            <div className="border border-border rounded-lg p-5">
              <div className="flex items-start gap-3 mb-3">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <h3 className="text-lg font-semibold">Finalidade</h3>
              </div>
              <p className="text-sm text-muted-foreground ml-8">
                Conforme <strong>Art. 6º, I da LGPD</strong>, realizamos o tratamento para propósitos legítimos, específicos, 
                explícitos e informados ao titular, sem possibilidade de tratamento posterior incompatível.
              </p>
            </div>

            <div className="border border-border rounded-lg p-5">
              <div className="flex items-start gap-3 mb-3">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <h3 className="text-lg font-semibold">Adequação</h3>
              </div>
              <p className="text-sm text-muted-foreground ml-8">
                Em conformidade com o <strong>Art. 6º, II da LGPD</strong>, garantimos compatibilidade do tratamento com as 
                finalidades informadas ao titular, de acordo com o contexto do tratamento.
              </p>
            </div>

            <div className="border border-border rounded-lg p-5">
              <div className="flex items-start gap-3 mb-3">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <h3 className="text-lg font-semibold">Necessidade</h3>
              </div>
              <p className="text-sm text-muted-foreground ml-8">
                Seguindo o <strong>Art. 6º, III da LGPD</strong>, limitamos o tratamento ao mínimo necessário para a realização 
                de suas finalidades, com abrangência dos dados pertinentes, proporcionais e não excessivos.
              </p>
            </div>

            <div className="border border-border rounded-lg p-5">
              <div className="flex items-start gap-3 mb-3">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <h3 className="text-lg font-semibold">Segurança</h3>
              </div>
              <p className="text-sm text-muted-foreground ml-8">
                Conforme <strong>Art. 6º, VII da LGPD</strong>, utilizamos medidas técnicas e administrativas aptas a proteger 
                os dados pessoais de acessos não autorizados e de situações acidentais ou ilícitas.
              </p>
            </div>

            <div className="border border-border rounded-lg p-5">
              <div className="flex items-start gap-3 mb-3">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <h3 className="text-lg font-semibold">Transparência</h3>
              </div>
              <p className="text-sm text-muted-foreground ml-8">
                De acordo com o <strong>Art. 6º, VI da LGPD</strong>, garantimos aos titulares informações claras, precisas e 
                facilmente acessíveis sobre a realização do tratamento e os respectivos agentes de tratamento.
              </p>
            </div>
          </div>
        </section>

        {/* Direitos dos Titulares */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <Users className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">Direitos dos Titulares de Dados</h2>
              <p className="text-base text-muted-foreground mb-4 leading-relaxed">
                Em conformidade com o <strong>Art. 18 da LGPD</strong>, garantimos aos titulares de dados pessoais:
              </p>
            </div>
          </div>

          <div className="grid gap-4 ml-12">
            <div className="border-l-4 border-primary pl-4 py-2">
              <h3 className="font-semibold text-base mb-1">I - Confirmação e Acesso</h3>
              <p className="text-sm text-muted-foreground">
                Confirmação da existência de tratamento e acesso aos dados (Art. 18, I e II)
              </p>
            </div>

            <div className="border-l-4 border-primary pl-4 py-2">
              <h3 className="font-semibold text-base mb-1">II - Correção</h3>
              <p className="text-sm text-muted-foreground">
                Correção de dados incompletos, inexatos ou desatualizados (Art. 18, III)
              </p>
            </div>

            <div className="border-l-4 border-primary pl-4 py-2">
              <h3 className="font-semibold text-base mb-1">III - Anonimização, Bloqueio ou Eliminação</h3>
              <p className="text-sm text-muted-foreground">
                Direito à anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em 
                desconformidade (Art. 18, IV)
              </p>
            </div>

            <div className="border-l-4 border-primary pl-4 py-2">
              <h3 className="font-semibold text-base mb-1">IV - Portabilidade</h3>
              <p className="text-sm text-muted-foreground">
                Portabilidade dos dados a outro fornecedor de serviço ou produto, mediante requisição expressa 
                (Art. 18, V)
              </p>
            </div>

            <div className="border-l-4 border-primary pl-4 py-2">
              <h3 className="font-semibold text-base mb-1">V - Eliminação</h3>
              <p className="text-sm text-muted-foreground">
                Eliminação dos dados pessoais tratados com o consentimento do titular (Art. 18, VI)
              </p>
            </div>

            <div className="border-l-4 border-primary pl-4 py-2">
              <h3 className="font-semibold text-base mb-1">VI - Informação sobre Compartilhamento</h3>
              <p className="text-sm text-muted-foreground">
                Informação das entidades públicas e privadas com as quais o controlador realizou uso 
                compartilhado de dados (Art. 18, VII)
              </p>
            </div>

            <div className="border-l-4 border-primary pl-4 py-2">
              <h3 className="font-semibold text-base mb-1">VII - Revogação do Consentimento</h3>
              <p className="text-sm text-muted-foreground">
                Revogação do consentimento, nos termos do § 5º do Art. 8º da LGPD (Art. 18, IX)
              </p>
            </div>
          </div>
        </section>

        {/* Bases Legais */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <FileText className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">Bases Legais para Tratamento</h2>
              <p className="text-base text-muted-foreground mb-4 leading-relaxed">
                Conforme o <strong>Art. 7º da LGPD</strong>, tratamos dados pessoais mediante as seguintes bases legais:
              </p>
            </div>
          </div>

          <div className="space-y-3 ml-12">
            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-sm">
                <strong>Art. 7º, I:</strong> Mediante consentimento do titular
              </p>
            </div>
            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-sm">
                <strong>Art. 7º, V:</strong> Quando necessário para a execução de contrato ou de procedimentos 
                preliminares relacionados a contrato do qual seja parte o titular
              </p>
            </div>
            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-sm">
                <strong>Art. 7º, VI:</strong> Para exercício regular de direitos em processo judicial, administrativo 
                ou arbitral
              </p>
            </div>
            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-sm">
                <strong>Art. 7º, IX:</strong> Quando necessário para atender aos interesses legítimos do controlador 
                ou de terceiro
              </p>
            </div>
          </div>
        </section>

        {/* Segurança e Medidas Técnicas */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <Lock className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">Medidas de Segurança</h2>
              <p className="text-base text-muted-foreground mb-4 leading-relaxed">
                Em atendimento ao <strong>Art. 46 da LGPD</strong>, os agentes de tratamento devem adotar medidas de 
                segurança, técnicas e administrativas aptas a proteger os dados pessoais. Implementamos:
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 ml-12">
            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">Criptografia</h3>
              <p className="text-sm text-muted-foreground">
                Dados sensíveis são criptografados em repouso e em trânsito
              </p>
            </div>
            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">Controle de Acesso</h3>
              <p className="text-sm text-muted-foreground">
                Acesso restrito baseado em necessidade e função
              </p>
            </div>
            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">Auditoria</h3>
              <p className="text-sm text-muted-foreground">
                Logs de acesso e tratamento para rastreabilidade
              </p>
            </div>
            <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-base mb-2">Treinamento</h3>
              <p className="text-sm text-muted-foreground">
                Capacitação contínua da equipe em proteção de dados
              </p>
            </div>
          </div>
        </section>

        {/* Incidentes de Segurança */}
        <section className="mb-12">
          <div className="flex items-start gap-4 mb-4">
            <AlertCircle className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">Comunicação de Incidentes</h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                Conforme o <strong>Art. 48 da LGPD</strong>, em caso de incidente de segurança que possa acarretar 
                risco ou dano relevante aos titulares, comunicaremos à ANPD (Autoridade Nacional de Proteção de Dados) 
                e aos titulares afetados em prazo razoável, com as seguintes informações:
              </p>
            </div>
          </div>

          <div className="ml-12 space-y-2 text-sm text-muted-foreground">
            <p>• Descrição da natureza dos dados pessoais afetados</p>
            <p>• Informações sobre os titulares envolvidos</p>
            <p>• Indicação das medidas técnicas e de segurança utilizadas</p>
            <p>• Riscos relacionados ao incidente</p>
            <p>• Motivos da demora, caso a comunicação não seja imediata</p>
            <p>• Medidas que foram ou serão adotadas para reverter ou mitigar os efeitos</p>
          </div>
        </section>

        {/* Encarregado DPO */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Encarregado de Proteção de Dados (DPO)</h2>
          <div className="border border-border rounded-lg p-6">
            <p className="text-base text-muted-foreground mb-4 leading-relaxed">
              Em conformidade com o <strong>Art. 41 da LGPD</strong>, designamos um Encarregado pelo tratamento de 
              dados pessoais (Data Protection Officer - DPO) para atuar como canal de comunicação entre o controlador, 
              os titulares dos dados e a ANPD.
            </p>
            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-sm font-semibold mb-2">Contato do DPO:</p>
              <p className="text-sm text-muted-foreground">Email: dpo@j3consultoria.com.br</p>
              <p className="text-sm text-muted-foreground mt-1">
                Para exercer seus direitos ou esclarecer dúvidas sobre o tratamento de seus dados pessoais, 
                entre em contato através do email acima.
              </p>
            </div>
          </div>
        </section>

        {/* Atualizações */}
        <section className="mb-8">
          <div className="bg-muted/50 border border-border rounded-lg p-6">
            <h2 className="text-xl font-bold mb-3">Atualizações desta Política</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Esta política de conformidade pode ser atualizada periodicamente para refletir mudanças em nossas 
              práticas ou na legislação aplicável. Recomendamos a revisão periódica deste documento.
            </p>
            <p className="text-sm text-muted-foreground mt-3">
              <strong>Última atualização:</strong> {new Date().toLocaleDateString('pt-BR')}
            </p>
          </div>
        </section>

        {/* Referência Legal */}
        <section>
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-5">
            <h3 className="text-base font-bold mb-2">Referência Legal</h3>
            <p className="text-sm text-muted-foreground">
              Lei nº 13.709, de 14 de agosto de 2018 - Lei Geral de Proteção de Dados Pessoais (LGPD)
              <br />
              Disponível em:{" "}
              <a 
                href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Portal da Legislação do Governo Federal
              </a>
            </p>
          </div>
        </section>
      </div>
    </PageLayout>
  );
};

export default LGPD;