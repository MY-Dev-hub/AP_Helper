// help.js - 도움말 페이지 JavaScript

// 컨텐츠 데이터 구조 (나중에 채울 예정)
const helpContentData = {
    // AP Glossary
    'glossary-activity': {
        title: 'Activity (활동)',
        content: `
            <div class="term-definition">
                <div class="term-content">
                    <p>추가의정서 신고 도우미에서 "활동(activity)"이란 추가의정서에 따라 신고 대상이 될 수 있는 
                    핵연료 주기와 관련된 모든 행위, 물질 또는 장비를 의미합니다.</p>
                    
                    <hr style="margin: 15px 0; border: none; border-top: 1px solid #ddd;">
                    
                    <p><strong>Definition:</strong></p>
                    <p style="font-style: italic; color: #666;">
                        Within the context of the AP Declaration Helper, an "activity" refers to any actions, 
                        materials, or equipment related to the nuclear fuel cycle that are potentially declarable 
                        under the Additional Protocol.
                    </p>
                </div>
            </div>
        `
    },
    'glossary-additional-protocol': {
        title: 'Additional Protocol',
        content: '<p>여기에 Additional Protocol 용어 설명이 들어갑니다.</p>'
    },
    'glossary-agency': {
        title: 'Agency',
        content: '<p>여기에 Agency 용어 설명이 들어갑니다.</p>'
    },
    'glossary-conversion': {
        title: 'Conversion (변환)',
        content: `
            <div class="term-definition">
                <div class="term-content">
                    <p><strong>변환</strong>은 핵물질의 화학적 조성을 추가 사용 또는 처리를 용이하게 하기 위해, 
                    특히 동위원소 분리 및/또는 원자로 연료 제조를 위한 공급 물질을 제공하기 위해 변환하는 
                    공정입니다.</p>

                    <p style="margin-top: 10px;">동위원소 분리를 위한 물질을 생산하기 위해, 천연 우라늄 광석 
                    농축물 또는 재처리로부터의 우라늄 산화물은 육불화우라늄(UF₆)으로 변환됩니다. 연료 제조를 
                    위한 물질을 생산하기 위해 다음과 같은 변환이 수행됩니다: U₃O₈ 또는 UF₆에서 이산화우라늄(UO₂)으로; 
                    U 또는 Pu 질산염에서 산화물로; 그리고 U 또는 Pu 산화물에서 금속으로.</p>

                    <p style="margin-top: 10px;">UF₆에서 UO₂로의 변환 작업은 일반적으로 우라늄 연료 제조 시설의 
                    변환 부문에서 수행되며, U 또는 Pu 질산염에서 산화물로의 변환은 일반적으로 재처리 시설의 
                    변환 부문 또는 혼합 산화물(MOX) 연료 제조 시설에서 수행됩니다.</p>

                    <hr style="margin: 15px 0; border: none; border-top: 1px solid #ddd;">

                    <p><strong>Definition (English):</strong></p>
                    <p style="font-style: italic; color: #666; margin-top: 10px;">
                        The process of converting the chemical composition of nuclear material so as to 
                        facilitate its further use or processing, in particular to provide feed material for 
                        isotope separation and/or reactor fuel fabrication. To produce material for isotope 
                        separation, natural uranium ore concentrates or uranium oxides from reprocessing are 
                        converted into uranium hexafluoride (UF₆). To produce material for fuel fabrication, 
                        the following conversions are carried out: U₃O₈ or UF₆ to uranium dioxide (UO₂); 
                        U or Pu nitrate to oxide; and U or Pu oxides to metal. Operations to convert UF₆ to 
                        UO₂ normally are performed in conversion sections of uranium fuel fabrication plants, 
                        while conversions of U or Pu nitrates to oxides normally are performed in conversion 
                        sections of reprocessing plants or in mixed oxide (MOX) fuel fabrication plants.
                    </p>

                    <div class="sources-box" style="margin-top: 15px;">
                        <strong>출처 / Source:</strong>
                        <ul>
                            <li>IAEA Safeguards Glossary 2001 Edition, Paragraph 5.17 (derived)</li>
                        </ul>
                    </div>

                    <p style="margin-top: 15px;"><strong>참고 / See also:</strong></p>
                    <ul>
                        <li>Plants for the Conversion of Uranium and Equipment Especially Designed Therefor 
                        (Model Additional Protocol, Annex II)</li>
                        <li>Conversion Plant (IAEA Safeguards Glossary Definition)</li>
                    </ul>
                </div>
            </div>
        `
    },
    'glossary-critical-facility': {
        title: 'Critical Facility (임계 시설)',
        content: `
            <div class="term-definition">
                <div class="term-content">
                    <p><strong>임계 시설</strong>은 핵분열성 물질(Fissionable Material 참조)이 사용되거나 
                    저장되는 장소입니다.</p>

                    <p style="margin-top: 10px;">예로는 핵 임계 연구가 수행되는 실험실에서부터 핵분열성 
                    물질을 위한 저장 배열에 이르기까지 다양합니다.</p>

                    <hr style="margin: 15px 0; border: none; border-top: 1px solid #ddd;">

                    <p><strong>Definition (English):</strong></p>
                    <p style="font-style: italic; color: #666; margin-top: 10px;">
                        A location where fissile material (see Fissionable Material) is used or stored. 
                        Examples range from laboratories where nuclear criticality studies are performed to 
                        storage arrays for fissile materials.
                    </p>

                    <p style="margin-top: 15px;"><strong>참고 / See also:</strong></p>
                    <ul>
                        <li>Critical Assembly</li>
                    </ul>
                </div>
            </div>
        `
    },
    'glossary-enrichment': {
        title: 'Enrichment Plant (or Isotope Separation Plant) (농축 시설 또는 동위원소 분리 시설)',
        content: `
            <div class="term-definition">
                <div class="term-content">
                    <p><strong>농축 시설(또는 동위원소 분리 시설)</strong>은 ²³⁵U의 존재비를 증가시키기 위해 
                    우라늄 동위원소를 분리하는 시설입니다.</p>

                    <p style="margin-top: 10px;">농축 시설에서 사용되는 주요 동위원소 분리 공정은 육불화우라늄(UF₆)으로 
                    작동하는 가스 원심분리 또는 기체 확산 공정입니다(이는 공기역학적 및 분자 레이저 공정의 공급 
                    물질이기도 함). 다른 동위원소 분리 공정으로는 전자기, 화학 교환, 이온 교환, 원자 증기 레이저 
                    및 플라즈마 공정이 있습니다.</p>

                    <hr style="margin: 15px 0; border: none; border-top: 1px solid #ddd;">

                    <p><strong>Definition (English):</strong></p>
                    <p style="font-style: italic; color: #666; margin-top: 10px;">
                        An installation for the separation of isotopes of uranium to increase the abundance 
                        of ²³⁵U. The main isotope separation processes used in enrichment plants are gas 
                        centrifuge or gaseous diffusion processes operating with uranium hexafluoride (UF₆) 
                        (which is also the feed material for aerodynamic and molecular laser processes). 
                        Other isotope separation processes include electromagnetic, chemical exchange, ion 
                        exchange, and atomic vapour laser and plasma processes.
                    </p>

                    <div class="sources-box" style="margin-top: 15px;">
                        <strong>출처 / Source:</strong>
                        <ul>
                            <li>IAEA Safeguards Glossary 2001 Edition, paragraph 5.20</li>
                        </ul>
                    </div>

                    <p style="margin-top: 15px;"><strong>참고 / See also:</strong></p>
                    <ul>
                        <li>Enrichment</li>
                    </ul>
                </div>
            </div>
        `
    },
    'glossary-enrichment-process': {
        title: 'Enrichment (농축)',
        content: `
            <div class="term-definition">
                <div class="term-content">
                    <p><strong>농축</strong>은 우라늄-233과 우라늄-235 동위원소의 합산 중량 대 문제의 총 
                    우라늄의 중량 비율로, 일반적으로 백분율로 표시됩니다.</p>

                    <p style="margin-top: 10px;">이 정의는 두 핵분열성 우라늄 동위원소의 합산 중량을 
                    다루지만, 실제로는 거의 혼합되지 않으며 일반적으로 별도로 계량관리됩니다.</p>

                    <p style="margin-top: 10px;">'농축'이라는 용어는 또한 원소에서 특정 동위원소의 존재비를 
                    증가시키는 동위원소 분리 공정과 관련하여 사용됩니다. 예를 들어 농축 우라늄 또는 중수의 
                    생산, 또는 핵분열성 동위원소가 증가된 플루토늄의 생산이 있습니다.</p>

                    <hr style="margin: 15px 0; border: none; border-top: 1px solid #ddd;">

                    <p><strong>Definition (English):</strong></p>
                    <p style="font-style: italic; color: #666; margin-top: 10px;">
                        The ratio of the combined weight of the isotopes uranium-233 and uranium-235 to that 
                        of the total uranium in question, usually stated as a percentage. Although this definition 
                        deals with the combined weight of the two fissile uranium isotopes, in practice they are 
                        rarely mixed and are normally accounted for separately. The term 'enrichment' is also used 
                        in relation to an isotope separation process by which the abundance of a specified isotope 
                        in an element is increased, such as the production of enriched uranium or heavy water, or 
                        of plutonium with an increase in the fissile isotope.
                    </p>

                    <div class="sources-box" style="margin-top: 15px;">
                        <strong>출처 / Source:</strong>
                        <ul>
                            <li>IAEA Safeguards Glossary 2001 Edition, Paragraph 4.20</li>
                        </ul>
                    </div>

                    <p style="margin-top: 15px;"><strong>참고 / See also:</strong></p>
                    <ul>
                        <li><a href="#glossary-enrichment" class="link">Enrichment Plant</a></li>
                    </ul>
                </div>
            </div>
        `
    },
    'glossary-facility': {
        title: 'Facility (시설)',
        content: `
            <div class="term-definition">
                <div class="term-content">
                    <p><strong>시설</strong>은 다음을 의미합니다:</p>
                    
                    <p style="margin-top: 10px;"><strong>1.</strong> 원자로, 임계 시설, 변환 플랜트, 
                    제조 플랜트, 재처리 플랜트, 동위원소 분리 플랜트 또는 별도의 저장 시설; 또는</p>
                    
                    <p style="margin-top: 10px;"><strong>2.</strong> 1 유효 킬로그램을 초과하는 양의 
                    핵물질이 통상적으로 사용되는 모든 장소.</p>

                    <hr style="margin: 15px 0; border: none; border-top: 1px solid #ddd;">

                    <p><strong>Definition (English):</strong></p>
                    <p style="font-style: italic; color: #666; margin-top: 10px;">
                        <strong>1.</strong> A reactor, a critical facility, a conversion plant, a fabrication 
                        plant, a reprocessing plant, an isotope separation plant or a separate storage 
                        installation; or
                    </p>
                    <p style="font-style: italic; color: #666;">
                        <strong>2.</strong> Any location where nuclear material in amounts greater than one 
                        effective kilogram is customarily used.
                    </p>

                    <div class="sources-box" style="margin-top: 15px;">
                        <strong>출처 / Source:</strong>
                        <ul>
                            <li>Model Additional Protocol (INFCIRC/540 (Corrected)), Article 18.i</li>
                        </ul>
                    </div>
                </div>
            </div>
        `
    },
    'glossary-fuel-fabrication': {
        title: 'Fuel Fabrication (핵연료 제조)',
        content: `
            <div class="term-definition">
                <div class="term-content">
                    <p><strong>핵연료 제조</strong>는 핵물질을 포함하는 연료 요소 또는 기타 원자로 구성요소를 
                    제조하는 것입니다. 관련된 변환, 저장 및 분석 부문은 일반적으로 제조 시설의 일부로 
                    포함됩니다.</p>

                    <p style="margin-top: 10px;">안전조치 목적상, 연료 제조 시설은 취급되는 핵물질에 따라 
                    더욱 세분화됩니다: 천연 우라늄, 감손 우라늄, 저농축 우라늄(LEU), 고농축 우라늄(HEU), 
                    토륨, 혼합 플루토늄-우라늄 산화물(MOX) 및 플루토늄.</p>

                    <hr style="margin: 15px 0; border: none; border-top: 1px solid #ddd;">

                    <p><strong>Definition (English):</strong></p>
                    <p style="font-style: italic; color: #666; margin-top: 10px;">
                        Manufacturing fuel elements or other reactor components containing nuclear material. 
                        The associated conversion, storage and analytical sections are usually included as 
                        parts of the fabrication plant. For safeguards purposes, fuel fabrication plants are 
                        further categorized according to the nuclear material handled: natural uranium, 
                        depleted uranium, low enriched uranium (LEU), high enriched uranium (HEU), thorium, 
                        mixed plutonium-uranium oxide (MOX) and plutonium.
                    </p>

                    <div class="sources-box" style="margin-top: 15px;">
                        <strong>출처 / Source:</strong>
                        <ul>
                            <li>IAEA Safeguards Glossary 2001 Edition, paragraph 5.18 (derived)</li>
                        </ul>
                    </div>

                    <p style="margin-top: 15px;"><strong>참고 / See also:</strong></p>
                    <ul>
                        <li>Fuel Fabrication Plant</li>
                    </ul>
                </div>
            </div>
        `
    },
    'glossary-heu': {
        title: 'High Enriched Uranium (HEU) (고농축 우라늄)',
        content: `
            <div class="term-definition">
                <div class="term-content">
                    <p><strong>고농축 우라늄(HEU)</strong>은 우라늄-235 동위원소를 20% 이상 포함하는 
                    우라늄입니다.</p>

                    <p style="margin-top: 10px;">HEU는 특수 핵분열성 물질이자 직접 사용 물질로 간주됩니다.</p>

                    <hr style="margin: 15px 0; border: none; border-top: 1px solid #ddd;">

                    <p><strong>Definition (English):</strong></p>
                    <p style="font-style: italic; color: #666; margin-top: 10px;">
                        Uranium containing 20 percent or more of the isotope Uranium-235. HEU is considered 
                        a special fissionable material and a direct use material.
                    </p>

                    <div class="sources-box" style="margin-top: 15px;">
                        <strong>출처 / Source:</strong>
                        <ul>
                            <li>IAEA Safeguards Glossary 2001 Edition, paragraph 4.13</li>
                        </ul>
                    </div>
                </div>
            </div>
        `
    },
    'glossary-lof': {
        title: 'Location Outside Facilities (LOF) (시설 외 장소)',
        content: `
            <div class="term-definition">
                <div class="term-content">
                    <p><strong>시설 외 장소(LOF)</strong>는 시설이 아니면서 1 유효 킬로그램 이하의 양으로 
                    핵물질이 통상적으로 사용되는 모든 설비 또는 장소를 의미합니다.</p>

                    <hr style="margin: 15px 0; border: none; border-top: 1px solid #ddd;">

                    <p><strong>Definition (English):</strong></p>
                    <p style="font-style: italic; color: #666; margin-top: 10px;">
                        Any installation or location, which is not a facility, where nuclear material is 
                        customarily used in amounts of one effective kilogram or less.
                    </p>

                    <div class="sources-box" style="margin-top: 15px;">
                        <strong>출처 / Source:</strong>
                        <ul>
                            <li>Model Additional Protocol (INFCIRC/540 (Corrected)), Article 18.j</li>
                        </ul>
                    </div>
                </div>
            </div>
        `
    },
    'glossary-nuclear-material': {
        title: 'Nuclear Material (핵물질)',
        content: `
            <div class="term-definition">
                <div class="term-content">
                    <p><strong>핵물질</strong>은 규정 Article XX에 정의된 모든 핵원료물질 또는 모든 특수 
                    핵분열성 물질을 의미합니다.</p>

                    <p style="margin-top: 10px;">핵원료물질이라는 용어는 광석 또는 광석 잔류물에 적용되는 
                    것으로 해석되지 않습니다. 이 의정서 발효 후 규정 Article XX에 따라 IAEA 이사회가 
                    핵원료물질 또는 특수 핵분열성 물질로 간주되는 물질에 추가하는 결정은 당사국의 수락이 
                    있는 경우에만 모델 추가의정서에 따라 효력을 갖습니다.</p>

                    <hr style="margin: 15px 0; border: none; border-top: 1px solid #ddd;">

                    <p><strong>Definition (English):</strong></p>
                    <p style="font-style: italic; color: #666; margin-top: 10px;">
                        Any source or any special fissionable material as defined in Article XX of the Statute. 
                        The term source material shall not be interpreted as applying to ore or ore residue. 
                        Any determination by the IAEA Board of Governors under Article XX of the Statute of the 
                        Agency after the entry into force of this Protocol which adds to the materials considered 
                        to be source material or special fissionable material shall have effect under the Model 
                        Additional Protocol only upon acceptance by the State.
                    </p>

                    <div class="sources-box" style="margin-top: 15px;">
                        <strong>출처 / Source:</strong>
                        <ul>
                            <li>Model Additional Protocol (INFCIRC/540 (Corrected)), Article 18.h</li>
                        </ul>
                    </div>
                </div>
            </div>
        `
    },
    'glossary-reactor': {
        title: 'Reactor (원자로)',
        content: `
            <div class="term-definition">
                <div class="term-content">
                    <p><strong>원자로</strong>는 "제어되고 자체 유지되는 핵분열 연쇄 반응이 유지될 수 있는 
                    모든 장치"입니다 [INFCIRC 66, para. 80].</p>

                    <p style="margin-top: 10px;">원자로는 안전조치가 적용되는 가장 많은 유형의 원자력 시설입니다. 
                    출력 수준과 목적에 따라 원자로는 동력로, 연구용 원자로 및 임계 집합체로 세분화됩니다 
                    (IAEA Safeguards Glossary Nos 5.6-5.15 참조).</p>

                    <hr style="margin: 15px 0; border: none; border-top: 1px solid #ddd;">

                    <p><strong>Definition (English):</strong></p>
                    <p style="font-style: italic; color: #666; margin-top: 10px;">
                        "Any device in which a controlled, self-sustaining fission chain reaction can be 
                        maintained" [INFCIRC 66, para. 80]. Reactors are the most numerous type of nuclear 
                        facility where safeguards are applied. Depending on their power level and purpose, 
                        reactors are subdivided into power reactors, research reactors and critical assemblies 
                        (see IAEA Safeguards Glossary Nos 5.6-5.15).
                    </p>

                    <div class="sources-box" style="margin-top: 15px;">
                        <strong>출처 / Source:</strong>
                        <ul>
                            <li>IAEA Safeguards Glossary 2001 Edition, paragraph 5.5</li>
                        </ul>
                    </div>
                </div>
            </div>
        `
    },
    'glossary-reprocessing': {
        title: 'Reprocessing (재처리)',
        content: `
            <div class="term-definition">
                <div class="term-content">
                    <p><strong>재처리</strong>는 사용후핵연료의 용해에 이어 핵분열 생성물로부터 핵물질을 
                    화학적으로 분리하는 것입니다.</p>

                    <p style="margin-top: 10px;">관련 활동에는 저장, 전처리(절단 및 용해) 작업, 변환 및 
                    분석 부문, 폐기물 처리, 그리고 액체 및 고체 폐기물 저장이 포함될 수 있습니다.</p>

                    <p style="margin-top: 10px;">재처리는 다음 단계를 포함합니다:</p>
                    <ul>
                        <li>연료 수령 및 저장</li>
                        <li>연료 피복 제거 및 용해</li>
                        <li>핵분열 생성물로부터 우라늄과 플루토늄 및 가능하면 다른 악티나이드(예: 아메리슘 및 
                        넵투늄) 분리</li>
                        <li>플루토늄으로부터 우라늄 분리</li>
                        <li>우라늄 및 플루토늄 정제</li>
                    </ul>

                    <p style="margin-top: 10px;">정제되면, 우라늄 질산염과 플루토늄 질산염은 재처리 시설에서 
                    각각 UO₂와 PuO₂ 분말로 변환될 수 있습니다.</p>

                    <hr style="margin: 15px 0; border: none; border-top: 1px solid #ddd;">

                    <p><strong>Definition (English):</strong></p>
                    <p style="font-style: italic; color: #666; margin-top: 10px;">
                        The chemical separation of nuclear material from fission products, following dissolution 
                        of spent fuel. Associated activities may include storage, head-end (cutting and dissolution) 
                        operations, conversion and analytical sections, waste treatment, and liquid and solid waste 
                        storage. Reprocessing involves the following steps: fuel receipt and storage, fuel decladding 
                        and dissolution, separation of uranium and plutonium and possibly other actinides (e.g. 
                        americium and neptunium) from fission products, separation of uranium from plutonium, and 
                        purification of uranium and plutonium. Once purified, uranium nitrate and plutonium nitrate 
                        may be converted, respectively, to UO₂ and PuO₂ powder at the reprocessing plant.
                    </p>

                    <div class="sources-box" style="margin-top: 15px;">
                        <strong>출처 / Source:</strong>
                        <ul>
                            <li>IAEA Safeguards Glossary 2001 Edition, paragraph 5.21 (derived)</li>
                        </ul>
                    </div>

                    <p style="margin-top: 15px;"><strong>참고 / See also:</strong></p>
                    <ul>
                        <li>Plants for the Reprocessing of Irradiated Fuel Elements and Equipment Especially 
                        Designed or Prepared Therefor (Model Additional Protocol (INFCIRC/540 (Corrected)), 
                        Annex II)</li>
                        <li>Reprocessing Plant (IAEA Safeguards Glossary Definition)</li>
                    </ul>
                </div>
            </div>
        `
    },
    'glossary-site': {
        title: 'Site (부지)',
        content: `
            <div class="term-definition">
                <div class="term-content">
                    <p><strong>부지</strong>는 폐쇄된 시설을 포함한 시설에 대한 관련 설계 정보 및 핵물질이 
                    통상적으로 사용되는 시설 외 장소(핵물질이 통상적으로 사용되었던 폐쇄된 시설 외 장소 포함, 
                    이는 열간셀이 있거나 변환, 농축, 연료 제조 또는 재처리와 관련된 활동이 수행된 장소로 
                    제한됨)에 대한 관련 정보에서 당사국이 구획한 구역을 의미합니다.</p>

                    <p style="margin-top: 10px;">여기에는 다음을 포함한 필수 서비스의 제공 또는 사용을 위해 
                    시설 또는 장소와 함께 위치한 모든 설비도 포함됩니다:</p>
                    <ul>
                        <li>핵물질을 포함하지 않는 조사된 물질 처리를 위한 열간셀</li>
                        <li>폐기물의 처리, 저장 및 처분을 위한 설비</li>
                        <li>추가의정서 Article 2.a.(iv)에 따라 당사국이 식별한 특정 활동과 관련된 건물</li>
                    </ul>

                    <hr style="margin: 15px 0; border: none; border-top: 1px solid #ddd;">

                    <p><strong>Definition (English):</strong></p>
                    <p style="font-style: italic; color: #666; margin-top: 10px;">
                        That area delimited by the State in the relevant design information for a facility, 
                        including a closed-down facility, and in the relevant information on a location outside 
                        facilities where nuclear material is customarily used, including a closed-down location 
                        outside facilities where nuclear material was customarily used (this is limited to 
                        locations with hot cells or where activities related to conversion, enrichment, fuel 
                        fabrication or reprocessing were carried out). It shall also include all installations, 
                        co-located with the facility or location, for the provision or use of essential services, 
                        including: hot cells for processing irradiated materials not containing nuclear material; 
                        installations for the treatment, storage and disposal of waste; and buildings associated 
                        with specified activities identified by the State under Additional Protocol Article 2.a.(iv).
                    </p>

                    <div class="sources-box" style="margin-top: 15px;">
                        <strong>출처 / Source:</strong>
                        <ul>
                            <li>Model Additional Protocol (INFCIRC/540 (Corrected)), Article 18.b</li>
                        </ul>
                    </div>
                </div>
            </div>
        `
    },
    'glossary-source-material': {
        title: 'Source Material',
        content: '<p>여기에 Source Material 용어 설명이 들어갑니다.</p>'
    },
    'glossary-rnd-activities': {
        title: 'Nuclear Fuel Cycle-Related Research and Development Activities (핵연료 주기 관련 연구 개발 활동)',
        content: `
            <div class="term-definition">
                <div class="term-content">
                    <p><strong>참고:</strong> 연구 개발(R&D) 활동은 나중에 실용적으로 적용할 수 있는 새로운 
                    방법론이나 물질을 발견하려는 모든 기술적 또는 과학적 노력으로 정의됩니다. 따라서 이는 
                    다음을 포함하되 이에 국한되지 않는 전체 범위의 활동을 포괄합니다:</p>
                    <ul>
                        <li>보고서 및 실험 결과와 같은 문서 기반 연구</li>
                        <li>개념 설계</li>
                        <li>시제품 및 모형</li>
                        <li>소프트웨어 개발</li>
                        <li>재료 시험</li>
                    </ul>

                    <p style="margin-top: 15px;"><strong>모델 추가의정서(INFCIRC/540 (Corrected))는 
                    핵연료 주기 관련 연구 개발 활동을 다음과 같이 정의합니다:</strong></p>
                    
                    <p style="font-style: italic;">다음 중 어느 하나의 공정 또는 시스템 개발 측면과 
                    구체적으로 관련된 활동:</p>
                    <ul>
                        <li>핵물질의 전환</li>
                        <li>핵물질의 농축</li>
                        <li>핵연료 제조</li>
                        <li>원자로</li>
                        <li>임계 시설</li>
                        <li>사용후핵연료 재처리</li>
                        <li>플루토늄, 고농축 우라늄 또는 우라늄-233을 포함하는 중준위 또는 고준위 폐기물의 
                        처리(저장 또는 처분을 위한 원소의 분리를 수반하지 않는 재포장 또는 조정은 제외)</li>
                    </ul>

                    <p style="margin-top: 15px;">단, 이론적 또는 기초 과학 연구나 산업용 방사성 동위원소 응용, 
                    의료, 수문학 및 농업 응용, 건강 및 환경 영향, 개선된 유지보수에 관한 연구 개발과 
                    관련된 활동은 포함하지 않습니다.</p>

                    <p style="margin-top: 15px;">'공정 또는 시스템 개발 측면과 관련된'이라는 문구는 기존 
                    공정 또는 시스템의 성능을 개선하기 위한 R&D와 핵물질이 존재하지 않는 다중 구성요소 
                    R&D 프로젝트의 구성요소를 포함하는 광범위한 의미로 의도되며, 하나 이상의 구성요소가 
                    핵물질을 포함하는 경우에도 해당됩니다.</p>

                    <p style="margin-top: 15px;">정확히 어떤 R&D 활동을 신고해야 하는지 결정할 때, 
                    '이론적 또는 기초 과학 연구'가 무엇인지 결정하고 건강 및 환경 영향과 개선된 유지보수를 
                    다루는 R&D 활동(명시적으로 제외됨)과 안전을 다루는 R&D 활동(추가의정서에 따라 신고 가능) 
                    사이에 존재하는 상당한 교차점을 다루는 데 어려움이 발생할 수 있습니다. 도움이 필요하면 
                    해당 도움말 주제를 참조하십시오.</p>

                    <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;">

                    <p><strong>Original Definition (English):</strong></p>
                    
                    <p style="font-style: italic; color: #666; margin-top: 10px;">
                        <strong>NOTE:</strong> A research and development (R&D) activity is defined as any 
                        technical or scientific endeavor that attempts to discover new methodologies or materials 
                        that can later be applied to practical uses. As such, this spans the full range of 
                        activities including, but not limited to:
                    </p>
                    <ul style="color: #666;">
                        <li>Paper based studies such as reports and experimental results</li>
                        <li>Conceptual designs</li>
                        <li>Prototypes and mock-ups</li>
                        <li>Software development</li>
                        <li>Materials testing</li>
                    </ul>

                    <p style="font-style: italic; color: #666; margin-top: 15px;">
                        The Model Additional Protocol (INFCIRC/540 (Corrected)) defines Nuclear Fuel Cycle 
                        Related Research and Development Activities as:
                    </p>
                    <p style="font-style: italic; color: #666;">
                        those activities which are specifically related to any process or system development 
                        aspect of any of the following:
                    </p>
                    <ul style="color: #666;">
                        <li>Conversion of nuclear material,</li>
                        <li>Enrichment of nuclear material,</li>
                        <li>Nuclear fuel fabrication,</li>
                        <li>Reactors,</li>
                        <li>Critical facilities,</li>
                        <li>Reprocessing of nuclear fuel,</li>
                        <li>Processing (not including repackaging or conditioning not involving the separation 
                        of elements, for storage or disposal) of intermediate or high-level waste containing 
                        plutonium, high enriched uranium or uranium-233,</li>
                    </ul>
                    <p style="font-style: italic; color: #666;">
                        but do not include activities related to theoretical or basic scientific research or 
                        to research and development on industrial radioisotope applications, medical, hydrological 
                        and agricultural applications, health and environmental effects and improved maintenance.
                    </p>

                    <div class="sources-box" style="margin-top: 20px;">
                        <strong>출처 / Source:</strong>
                        <ul>
                            <li>Model Additional Protocol (INFCIRC/540 (Corrected)), Article 18.a</li>
                        </ul>
                    </div>

                    <p style="margin-top: 15px;"><strong>참고 / See also:</strong></p>
                    <ul>
                        <li><a href="#tip-rnd-nuclear-material" class="link">R&D Activities and Nuclear Material - What must be declared?</a></li>
                        <li><a href="#tip-rnd-state-control" class="link">R&D Activities that are Funded, Specifically Authorized or Controlled by, or Carried Out on Behalf of the State</a></li>
                    </ul>
                </div>
            </div>
        `
    },
    // ... 나머지 용어들도 동일한 구조로 추가
    
    // Declarable Activities
    'article-2a-i': {
        title: 'Article 2.a.(i) - 핵연료주기 관련 연구개발',
        content: `
            <div class="article-content">
                <h3>Article 2 - 정보 제공</h3>
                <p><strong>a.</strong> 당사국은 기구에 다음 사항을 포함하는 신고서를 제공한다:</p>
                <p style="padding-left: 20px;">
                    <strong>(i)</strong> 당사국이 자금을 지원하거나, 특별히 허가하거나, 통제하거나, 
                    또는 당사국을 대신하여 수행되는, 핵물질이 관여하지 않는 핵연료주기 관련 
                    연구개발 활동의 위치를 명시하는 정보 및 일반적 설명
                </p>

                <h3>신고 자료 준비 지침</h3>
                <p class="guideline-intro">
                    다음 지침은 IAEA의 "안전조치 협정에 대한 모델 추가의정서 Article 2 및 3에 따른 
                    신고서 준비 및 제출을 위한 지침 및 양식"(2004년 5월)에서 Article 2.a.(i)에 대한 
                    구체적 지침을 발췌한 것입니다. 추가 세부사항은 지침을 참조하십시오.
                </p>

                <p><strong>2.</strong> Article 2 지침의 원본은 추가 설명 없이 Article 2.a.(i) 
                신고 요구사항에 관한 모델 의정서의 문구를 반복했습니다. 기구와 당사국 모두의 
                경험은 명확화가 필요함을 분명히 보여주지만, 모든 가능한 경우를 다룰 수 없음을 
                미리 인정해야 합니다. 추가의정서의 정신과 의도에 부합하는 판단이 여전히 필요하며, 
                기구와의 협의가 권장됩니다.</p>

                <p><strong>3.</strong> Article 2.a.(i)(및 2.b.(i))의 문구는 관련 R&D에 대한 
                일반적인 설명만 프로그램 또는 프로젝트 수준에서 제공되어야 함을 명시합니다. 
                세부사항은 필요하지 않지만 일반적인 설명은 수행 중인 R&D, 시간 프레임 및 
                목표에 대해 명확해야 합니다. 다음 예시들은 세부사항 수준에 대한 추가 명확화를 
                제공하기 위한 것입니다. Article 2.a.(i)와 2.b.(i)에 따라 신고해야 할 사항의 
                구별이 때때로 어렵고, 기구와의 협의를 통해 사례별로 결정되어야 함을 인정합니다.</p>

                <p><strong>4.</strong> Article 18.a는 핵연료주기 관련 R&D가 무엇을 의미하는지에 
                대한 긍정적 정의를 제공하며(즉, 연료주기의 7개 지정 영역의 공정 또는 시스템 
                개발 측면과 구체적으로 관련된 활동), 이론적 또는 기초 과학 연구 및 명시된 
                비핵 응용, 건강 및 환경 영향, 개선된 유지보수에 대한 R&D를 제외합니다. 
                특히 산업용 방사성 동위원소, 의료, 수문학 및 농업 응용을 다루는 R&D는 
                신고할 필요가 없습니다.</p>

                <p><strong>5.</strong> 이론적 및 기초 연구는 공정의 기본적 또는 근본적 측면을 
                다룹니다. 이론적 및 기초 연구는 확립된 원리로부터 발전할 수 있으며 연구 결과가 
                응용될 수 있지만, 현재 구성된 연구는 응용에 의해 동기부여되지 않으며 응용을 
                다루지도 않습니다(예: 과학 지식의 축적에 기여하는 것이 의도임). 연구가 이론적 
                또는 기초적인지 여부와 Article 2.a.(i)에 따른 신고 의무에 대한 결정은 두 가지 
                질문에 대한 답변을 통해 가장 잘 해결됩니다:</p>

                <p style="padding-left: 20px;">
                    <strong>(a)</strong> 연구가 성공적으로 완료되면 직접적인 응용이 있는가?<br>
                    <strong>(b)</strong> 응용이 전체적으로 또는 부분적으로 Article 18.a에서 
                    식별된 핵 공정 또는 시스템의 개발과 직접 관련이 있는가?
                </p>

                <p>예를 들어, 사용후핵연료 재처리 공정 개발에 사용될 화학 반응 속도 측정을 
                목표로 하는 연구는 두 질문에 대한 답이 모두 예이므로 신고되어야 합니다. 
                반면, 의료 응용을 위한 방사성 동위원소를 조사된 표적 물질에서 회수하기 위한 
                화학에 관한 유사한 연구는 신고할 필요가 없습니다(즉, 두 번째 질문에 대한 답이 
                아니오입니다). 이러한 방식으로 볼 때, Article 18.a에서 식별된 연료주기의 
                요소 개발을 다루는 타당성 연구 또는 컴퓨터 기반 연구(예: 시뮬레이션)는 
                신고되어야 합니다.</p>

                <p><strong>6.</strong> Article 18.a에서 식별된 공정의 안전한 운영과 관련된 
                여러 요소에 대한 연구는 신고되어야 합니다. 안전 고려사항이 임계 방지를 위한 
                하드웨어 설계 및 운영 절차, 냉각재 상실 시 열 제거를 위한 시스템, 원자로 
                제어를 위한 계측 및 장비 또는 기타 무수한 요소이든, 이는 식별된 공정의 개발에 
                내재되어 있습니다. 이것이 이러한 종류의 연구를 Article 2.a.(i)에 따른 신고 
                요구사항에 포함시키는 근거입니다.</p>

                <p><strong>7.</strong> Article 2.a.(i) 및 18.a의 일부 다른 문구 및 의도에 대한 
                명확화는 다음과 같습니다:</p>

                <p style="padding-left: 20px;">
                    <strong>(c)</strong> "자금을 지원하거나, 특별히 허가하거나, 통제하거나, 
                    또는 당사국을 대신하여 수행되는"이라는 문구는 당사국이 자체 이익을 추구하거나 
                    다른 주체를 대신하여 관여하는 모든 핵연료주기 관련 R&D를 포괄하기 위한 
                    것입니다. 당사국 관여의 예로는 소유권, 자금 지원, 행정적 통제 또는 
                    허가가 있습니다.
                </p>

                <p style="padding-left: 20px;">
                    <strong>(b)</strong> "공정 또는 시스템 개발 측면과 관련된"이라는 문구는 
                    기존 공정 또는 시스템의 성능을 개선하기 위한 R&D와 핵물질이 존재하지 않는 
                    다중 구성요소 R&D 프로젝트의 구성요소를 포함하는 광범위한 의미로 의도되며, 
                    하나 이상의 구성요소가 핵물질을 포함하는 경우에도 해당됩니다.
                </p>

                <p><strong>8.</strong> 각 항목에 대해 "연료주기 단계" 열에는 Article 18.a에 
                나열된 관련 R&D 영역(예: 전환 또는 농축)이 포함되어야 합니다. 단일 R&D 
                프로젝트가 하나 이상의 연료주기 단계와 관련될 수 있습니다. 이 경우 다른 
                연료주기 단계는 코멘트 열에 반영되어야 합니다. "연료주기 단계"로서 원자로라는 
                용어는 사용후핵연료 관리를 포함하는 광범위하게 해석되어야 합니다. 
                사용후핵연료 관리는 또한 사용후핵연료 처분과 관련된 R&D 활동을 포함해야 
                합니다.</p>

                <p><strong>9.</strong> "위치" 열에는 R&D가 수행되는 조직의 이름과 주소가 
                포함되어야 합니다. 이는 모 조직의 이름과 주소가 선택적으로 포함되더라도 
                필수적입니다. 주소는 기구가 이 위치와 당사국 신고의 다른 부분에서 명시된 
                다른 위치 간의 지리적 관계를 결정할 수 있을 만큼 상세하고 구체적이어야 하며, 
                접근이 필요한 경우 위치와 관련하여 모호하지 않은 접근 통보를 제공할 수 
                있어야 합니다.</p>

                <p><strong>10.</strong> Article 2.a.(i)에 따른 신고 업데이트는 일반적으로 
                일정 기간 동안의 활동을 다루는 현황 보고서가 될 것입니다(예: 연도 중에 수행된 
                활동을 다루는 연말 활동 현황). 해당 연도 중에 중단되었을 수 있는 이전에 
                신고된 R&D는 기간 말 현황이 프로젝트가 종료되었더라도 마지막으로 한 번 더 
                보고되어야 합니다.</p>

                <p><strong>11.</strong> 각 R&D 활동의 "일반적 설명"에는 다음이 포함되어야 
                합니다:</p>

                <p style="padding-left: 20px;">
                    <strong>a.</strong> R&D 활동의 제목<br>
                    <strong>b.</strong> 향후 활동 참조 시 모호함을 피하기 위한 활동의 프로젝트 
                    번호 또는 기타 고유 식별자<br>
                    <strong>c.</strong> R&D 활동에 대한 당사국의 관계 또는 연결<br>
                    <strong>d.</strong> 수행 중인 작업에 대한 간략한 설명(작업이 여러 조직에 
                    분산되어 있는 경우, 작업 설명은 누가 무엇을 하고 있는지 식별해야 함)<br>
                    <strong>e.</strong> 특정 R&D 활동의 목표 및 신고 시점에 그러한 목표가 
                    달성된 정도(예: 목표를 향한 작업이 막 시작되었는지, 진행 중인지, 
                    목표가 달성되었는지)<br>
                    <strong>f.</strong> 목표에서 명확하지 않은 경우 R&D 결과의 의도된 응용<br>
                    <strong>g.</strong> 해당하는 경우, R&D 활동에 협력하고 있는 다른 당사국 내 
                    조직 및 위치의 식별
                </p>

                <p><strong>12.</strong> 또한 각 R&D 활동의 "일반적 설명"에 관리된 접근이 
                적용될 수 있는 현장 또는 위치의 장소가 있는 경우(Article 7.b) 이를 포함하면 
                기구에 도움이 될 것입니다.</p>

                <div class="sources-box">
                    <strong>출처:</strong>
                    <ul>
                        <li>Model Additional Protocol (INFCIRC/540 (Corrected)), Article 2.a.(i)</li>
                        <li>Guidelines and Format for Preparation and Submission of Declarations 
                            Pursuant to Articles 2 and 3 of the Model Protocol Additional to 
                            Safeguards Agreements (May 2004)</li>
                    </ul>
                </div>
            </div>
        `
    },
    'article-2a-ii': {
        title: 'Article 2.a.(ii) - 효율성 또는 효과성 향상',
        content: `
            <div class="article-content">
                <h3>Article 2 - 정보 제공</h3>
                <p><strong>a.</strong> 당사국은 기구에 다음 사항을 포함하는 신고서를 제공한다:</p>
                <p style="padding-left: 20px;">
                    <strong>(ii)</strong> 효율성 또는 효과성의 향상이 예상되는 것을 근거로 기구가 
                    식별하고 당사국이 동의한, 핵물질이 통상적으로 사용되는 시설 및 시설 외 장소에서의 
                    안전조치 관련 운영 활동에 관한 정보
                </p>

                <p><strong>참고:</strong> 이 조항은 기구의 구체적 요청이 있는 경우에만 신고를 
                요구합니다.</p>

                <div class="sources-box">
                    <strong>출처:</strong>
                    <ul>
                        <li>Model Additional Protocol (INFCIRC/540 (Corrected)) - Article 2.a.(ii)</li>
                    </ul>
                </div>
            </div>
        `
    },
    'article-2a-iii': {
        title: 'Article 2.a.(iii) - 건물 및 부지',
        content: `
            <div class="article-content">
                <h3>Article 2 - 정보 제공</h3>
                <p><strong>a.</strong> 당사국은 기구에 다음 사항을 포함하는 신고서를 제공한다:</p>
                <p style="padding-left: 20px;">
                    <strong>(iii)</strong> 각 부지의 각 건물에 대한 일반적 설명(용도 포함, 그리고 
                    그 설명에서 명백하지 않은 경우 내용물 포함). 설명에는 부지 지도를 포함한다.
                </p>

                <h3>신고 자료 준비 지침</h3>
                <p class="guideline-intro">
                    다음 지침은 IAEA의 "안전조치 협정에 대한 모델 추가의정서 Article 2 및 3에 따른 
                    신고서 준비 및 제출을 위한 지침 및 양식"(2004년 5월)에서 Article 2.a.(iii)에 
                    대한 구체적 지침을 발췌한 것입니다. 추가 세부사항은 지침을 참조하십시오.
                </p>

                <p><strong>3.</strong> 최초 신고서는 각 부지의 모든 건물(임시 건물이나 구조물을 
                포함한 기타 관련 구조물 포함)을 포함해야 하며, 각 건물에 대해 별도의 항목을 
                작성해야 합니다. 후속 연간 업데이트 신고서는 이전 신고 이후 변경이 있는 부지 
                신고서 및 관련 건물만 다루어야 합니다. 부지에 대한 업데이트 신고서는 변경이 
                발생했거나 새로운 정보가 제공되는 관련 항목이 전체적으로 제출되는 새로운 
                신고서여야 합니다. 동일하게 유지되는 항목은 반복할 필요가 없습니다.</p>

                <p><strong>4.</strong> '시설/LOF 코드' 열에는 시설(또는 LOF의 경우 MBA/KMP 코드 
                조합)의 일부인 부지의 모든 건물에 대한 시설 코드가 포함되어야 합니다.</p>

                <p><strong>5.</strong> '건물' 열에는 부지 지도에서 건물을 명확하게 식별할 수 있는 
                건물 번호 또는 기타 명칭이 포함되어야 합니다.</p>

                <p><strong>6.</strong> 각 건물의 '일반적 설명'에는 다음이 포함되어야 합니다:</p>

                <p style="padding-left: 20px;">
                    <strong>a.</strong> 건물의 크기(층수 및 대략적인 총 평방미터 면적 또는 건물의 
                    치수);<br>
                    <strong>b.</strong> 건물의 용도 및 명시된 용도에서 명백하지 않은 경우 건물의 
                    주요 내용물; 그리고<br>
                    <strong>c.</strong> 공식적으로 요구되지는 않지만, 신고 항목에서 건물의 이전 
                    용도를 설명하는 것이 도움이 되는 경우가 있습니다. 이는 특히 이전 용도가 
                    핵물질과 관련된 경우 관련이 있습니다. 시설 DIQ 또는 LOF 설명에서 이전에 
                    제공된 정보는 반복할 필요가 없지만 DIQ 또는 LOF 정보는 최신이어야 하며 시설 
                    또는 LOF의 상황을 정확하게 반영해야 합니다.
                </p>

                <p><strong>7.</strong> 부지의 정확한 경계, 모든 건물 및 기타 구조물의 위치, 
                철도, 도로, 강 등을 보여주는 부지의 현재 다이어그램 또는 지도는 각 부지에 대한 
                Article 2.a.(iii) 신고서에 첨부되어야 합니다. 지도 또는 다이어그램의 축척과 
                북쪽에 대한 지리적 방향이 표시되어야 합니다. 가능한 경우 지도 또는 다이어그램의 
                최소한 하나의 참조 위치에 대한 지리적 좌표를 제공해야 합니다. 좌표의 가용성은 
                기구가 지도 및 위성 이미지에서 건물을 식별하는 것을 용이하게 합니다.</p>

                <div class="sources-box">
                    <strong>출처:</strong>
                    <ul>
                        <li>Model Additional Protocol (INFCIRC/540 (Corrected)), Article 2.a.(iii)</li>
                        <li>Guidelines and Format for Preparation and Submission of Declarations 
                            Pursuant to Articles 2 and 3 of the Model Protocol Additional to 
                            Safeguards Agreements (May 2004)</li>
                    </ul>
                </div>
            </div>
        `
    },
    'article-2a-iv': {
        title: 'Article 2.a.(iv) - 제조, 조립 및 건설',
        content: `
            <div class="article-content">
                <h3>Article 2 - 정보 제공</h3>
                <p><strong>a.</strong> 당사국은 기구에 다음 사항을 포함하는 신고서를 제공한다:</p>
                <p style="padding-left: 20px;">
                    <strong>(iv)</strong> 이 의정서 부록 I에 명시된 활동에 종사하는 각 장소의 운영 
                    규모에 대한 설명
                </p>

                <h3>신고 자료 준비 지침</h3>
                <p class="guideline-intro">
                    다음 지침은 IAEA의 "안전조치 협정에 대한 모델 추가의정서 Article 2 및 3에 따른 
                    신고서 준비 및 제출을 위한 지침 및 양식"(2004년 5월)에서 Article 2.a.(iv)에 
                    대한 구체적 지침을 발췌한 것입니다. 추가 세부사항은 지침을 참조하십시오.
                </p>

                <p><strong>2.</strong> 각 장소 및 부록 I에 나열된 각 활동에 대해 별도의 항목을 
                작성해야 합니다. '부록 I 항목' 열에는 의정서 부록 I에 나열된 관련 활동을 
                참조해야 합니다(예: (iii) 또는 (xv)). '장소' 열에는 활동이 수행되는 조직의 
                이름과 주소가 포함되어야 합니다. 이는 모 조직의 이름과 주소가 선택적으로 
                포함되더라도 필수적입니다. 주소는 기구가 이 장소와 당사국 신고의 다른 부분에서 
                명시된 다른 장소 간의 지리적 관계를 결정할 수 있을 만큼 상세하고 구체적이어야 
                하며, 접근이 필요한 경우 장소와 관련하여 모호하지 않은 접근 통보를 제공할 수 
                있어야 합니다. 장소에 대한 부정확성이나 모호성이 있는 경우, 기구가 상세한 지도에서 
                활동을 찾을 수 있도록 지리적 좌표가 필요합니다. 활동이 원자력 시설 또는 LOF의 
                부지에 위치한 경우, 시설 또는 LOF 코드(또는 사용되는 경우 부지 코드/이름)를 
                '장소' 열에 포함해야 하며, 활동이 수용된 건물에 대한 Article 2.a.(iii) 신고서 및 
                항목 번호를 'Ref.' 열에 입력해야 합니다. 다른 국가에서 당사국을 대신하여 수행되는 
                제조 활동을 신고할 필요는 없습니다. 이 문제는 일반적으로 다른 국가의 관련 품목 
                수출 신고에서 다루어지기 때문입니다. 장소가 부록 I의 품목 생산을 중단하는 경우(또는 
                열간셀 건설이 완료되는 경우) 이에 대한 최종 신고서를 제출해야 하며, 생산이 
                재개되지 않는 한 추가 신고는 필요하지 않습니다.</p>

                <p><strong>3.</strong> 각 장소의 '운영 규모 설명' 열에는 다음이 포함되어야 
                합니다:</p>

                <p style="padding-left: 20px;">
                    <strong>a.</strong> 기구가 활동 및 그 제품과 당사국의 핵연료 주기 및 프로그램 
                    (수출을 고려하여) 간의 관계를 결정할 수 있을 만큼 충분한 활동 및 그 제품에 
                    대한 간략한 설명;<br>
                    <strong>b.</strong> 부록 I에 나열된 각 제조 활동의 운영 규모 표시(예: 대략적인 
                    생산 능력 및 신고 기간 동안 그 능력이 활용된 정도 또는 신고 기간 동안의 생산). 
                    생산이 실제로 이루어지지 않는 경우 부록 I의 품목 생산에 대한 당사국의 일반적인 
                    능력을 신고할 필요는 없습니다; 그리고<br>
                    <strong>c.</strong> 관리된 접근이 적용될 수 있는 장소의 장소가 있는 경우 
                    (선택적이지만, 당사국이 문제의 장소에 대한 기구의 접근 요청 전에 미리 의도를 
                    신고하는 것이 유용할 것입니다(Article 7.b.). 관리된 접근에 대한 당사국의 
                    제안에 관한 세부사항은 기구의 접근에 따른 협의 과정에서 제공될 수 있습니다.
                </p>

                <div class="sources-box">
                    <strong>출처:</strong>
                    <ul>
                        <li>Model Additional Protocol (INFCIRC/540 (Corrected)), Article 2.a.(iv)</li>
                        <li>Guidelines and Format for Preparation and Submission of Declarations 
                            Pursuant to Articles 2 and 3 of the Model Protocol Additional to 
                            Safeguards Agreements (May 2004)</li>
                    </ul>
                </div>
            </div>
        `
    },
    'article-2a-v': {
        title: 'Article 2.a.(v) - 광산 및 농축 플랜트',
        content: `
            <div class="article-content">
                <h3>Article 2 - 정보 제공</h3>
                <p><strong>a.</strong> 당사국은 기구에 다음 사항을 포함하는 신고서를 제공한다:</p>
                <p style="padding-left: 20px;">
                    <strong>(v)</strong> 우라늄 광산 및 농축 플랜트와 토륨 농축 플랜트의 위치, 
                    운영 상태 및 추정 연간 생산 능력, 그리고 당사국 전체로서 이러한 광산 및 
                    농축 플랜트의 현재 연간 생산량을 명시하는 정보. 당사국은 기구의 요청이 있을 때 
                    개별 광산 또는 농축 플랜트의 현재 연간 생산량을 제공한다. 이 정보의 제공은 
                    상세한 핵물질 계량관리를 요구하지 않는다.
                </p>

                <h3>신고 자료 준비 지침</h3>
                <p class="guideline-intro">
                    다음 지침은 IAEA의 "안전조치 협정에 대한 모델 추가의정서 Article 2 및 3에 따른 
                    신고서 준비 및 제출을 위한 지침 및 양식"(2004년 5월)에서 Article 2.a.(v)에 
                    대한 구체적 지침을 발췌한 것입니다. 추가 세부사항은 지침을 참조하십시오.
                </p>

                <p><strong>2.</strong> '운영' 및 '상태' 열의 항목은 관련된 원소 및 운영을 명시해야 
                합니다. 예: 'U 광산 및 제분(농축),' 'Th 농축 플랜트' 등, 그리고 그 운영 상태, 
                즉 '운영 중,' '일시적 폐쇄,' 또는 '영구적 폐쇄.' 각 운영에 대해 별도의 항목이 
                필요합니다. 보고 의무는 운영 상태에 관계없이 모든 광산 및 농축 플랜트를 포함합니다. 
                신고서에는 우라늄이 부산물로 생산되거나 생산되었던 광산 활동이 포함되어야 합니다. 
                영구적으로 폐쇄된 광산은 한 번만 다루어져야 하며, 폐쇄되었다고 신고하고 생산 능력은 
                0으로 신고합니다. 환경적으로 복원된 이전 광산의 위치도 신고의 완전성과 투명성을 위해 
                자발적으로 신고될 수 있습니다. 당사국 전체의 총 현재 연간 생산량 수치는 두 개의 
                항목이 필요합니다: 하나는 우라늄, 다른 하나는 토륨. 이러한 항목의 경우 '상태' 
                열에 '합계'라는 단어를 입력해야 합니다.</p>

                <p><strong>3.</strong> 개별 광산 또는 농축 플랜트의 현재 연간 생산량에 대한 기구의 
                특정 요청에 대한 응답은 별도의 Article 2.a.(v) 신고서에 포함되거나, 신고서가 기구 
                요청 후 60일 이내에 발송되는 경우 연간 Article 2.a.(v) 업데이트 신고서에 별도의 
                항목으로 포함될 수 있습니다. 이러한 항목의 'Ref.' 열에는 해당 연도 해당 광산 또는 
                플랜트의 신고된 추정 연간 생산 능력에 대한 신고서 항목 참조 번호와 '실제' 및 
                연도(예: Actual 1998)가 '상태' 열에 입력되어야 합니다.</p>

                <p><strong>4.</strong> '장소' 열에는 광산 또는 플랜트가 위치한 조직의 이름과 
                주소가 포함되어야 합니다. 이는 모 조직의 이름과 주소가 선택적으로 포함되더라도 
                필수적입니다. 주소는 기구가 이 장소와 당사국 신고의 다른 부분에서 명시된 다른 
                장소 간의 지리적 관계를 결정할 수 있을 만큼 상세하고 구체적이어야 하며, 접근이 
                필요한 경우 장소와 관련하여 모호하지 않은 접근 통보를 제공할 수 있어야 합니다. 
                장소에 대한 부정확성이나 모호성이 있는 경우, 기구가 지도에서 장소를 찾을 수 있도록 
                지리적 좌표를 제공해야 합니다. 광산 또는 플랜트가 원자력 시설 또는 LOF의 부지에 
                위치한 경우, 시설 또는 LOF 코드를 '장소' 열에 포함해야 하며, 활동이 수용된 건물에 
                대한 Article 2.a.(iii) 신고서 및 항목 번호를 'Ref.' 열에 입력해야 합니다. '합계' 
                항목(당사국 전체의 총 현재 연간 생산량 수치 보고)의 '장소' 열은 당사국의 이름이어야 
                합니다. 위치가 표시된 지도가 도움이 될 것입니다.</p>

                <p><strong>5.</strong> '추정 연간 생산 능력(원소 톤: U 또는 Th)' 열에는 다음이 
                포함되어야 합니다:</p>

                <p style="padding-left: 20px;">
                    <strong>a.</strong> 개별 광산 및 농축 플랜트의 경우(일반적으로 U 광석 농축 
                    플랜트는 광산과 함께 위치함; 그렇지 않은 경우 U 광석 농축 플랜트는 별도의 
                    항목으로 설명되어야 함), 적절하게 원소, 우라늄(U) 또는 토륨(Th)의 톤으로 
                    표시된 추정 연간 생산 능력;<br>
                    <strong>b.</strong> 당사국 전체의 현재 연간 생산량(실제)의 경우, 신고 기간 
                    (즉, 최초 신고 및 업데이트를 위한 가장 최근 역년) 동안 생산된 우라늄 및 토륨의 
                    톤; 그리고<br>
                    <strong>c.</strong> 기구 요청에 응답하여 개별 광산 또는 농축 플랜트의 현재 
                    연간 생산량(실제)의 경우, 해당 연도 동안 지정된 광산 또는 플랜트에서 생산된 
                    우라늄 또는 토륨의 톤.
                </p>

                <div class="sources-box">
                    <strong>출처:</strong>
                    <ul>
                        <li>Model Additional Protocol (INFCIRC/540 (Corrected)), Article 2.a.(v)</li>
                        <li>Guidelines and Format for Preparation and Submission of Declarations 
                            Pursuant to Articles 2 and 3 of the Model Protocol Additional to 
                            Safeguards Agreements (May 2004)</li>
                    </ul>
                </div>
            </div>
        `
    },
    'article-2a-vi': {
        title: 'Article 2.a.(vi) - 핵원료물질',
        content: `
            <div class="article-content">
                <h3>Article 2 - 정보 제공</h3>
                <p><strong>a.</strong> 당사국은 기구에 다음 사항을 포함하는 신고서를 제공한다:</p>
                <p style="padding-left: 20px;">
                    <strong>(vi)</strong> 연료 제조 또는 동위원소 농축에 적합한 조성과 순도에 
                    도달하지 않은 핵원료물질에 관한 다음 정보:
                </p>

                <p style="padding-left: 40px;">
                    <strong>(a)</strong> 당사국 내에서 물질이 우라늄 10 메트릭톤 및/또는 토륨 
                    20 메트릭톤을 초과하는 수량으로 존재하는 각 장소에 대한 수량, 화학 조성, 
                    핵 또는 비핵 사용 여부에 관계없이 그러한 물질의 사용 또는 의도된 사용, 그리고 
                    1 메트릭톤을 초과하는 수량이 있는 다른 장소들에 대해서는, 당사국 전체의 합계가 
                    우라늄 10 메트릭톤 또는 토륨 20 메트릭톤을 초과하는 경우 당사국 전체의 합계. 
                    이 정보의 제공은 상세한 핵물질 계량관리를 요구하지 않는다;
                </p>

                <p style="padding-left: 40px;">
                    <strong>(b)</strong> 다음을 초과하는 수량으로 특별히 비핵 목적을 위해 당사국 
                    밖으로의 각 수출에 대한 수량, 화학 조성 및 목적지:
                </p>

                <p style="padding-left: 60px;">
                    <strong>(1)</strong> 우라늄 10 메트릭톤, 또는 당사국에서 동일한 국가로의 
                    연속적인 우라늄 수출의 경우 각각 10 메트릭톤 미만이지만 연간 총 10 메트릭톤을 
                    초과하는 경우,<br>
                    <strong>(2)</strong> 토륨 20 메트릭톤, 또는 당사국에서 동일한 국가로의 
                    연속적인 토륨 수출의 경우 각각 20 메트릭톤 미만이지만 연간 총 20 메트릭톤을 
                    초과하는 경우;
                </p>

                <p style="padding-left: 40px;">
                    <strong>(c)</strong> 다음을 초과하는 수량으로 특별히 비핵 목적을 위해 당사국 
                    안으로의 각 수입에 대한 수량, 화학 조성, 현재 위치 및 사용 또는 의도된 사용:
                </p>

                <p style="padding-left: 60px;">
                    <strong>(1)</strong> 우라늄 10 메트릭톤, 또는 당사국 안으로의 연속적인 우라늄 
                    수입의 경우 각각 10 메트릭톤 미만이지만 연간 총 10 메트릭톤을 초과하는 경우,<br>
                    <strong>(2)</strong> 토륨 20 메트릭톤, 또는 당사국 안으로의 연속적인 토륨 
                    수입의 경우 각각 20 메트릭톤 미만이지만 연간 총 20 메트릭톤을 초과하는 경우,
                </p>

                <p style="padding-left: 40px;">
                    비핵 사용을 위한 그러한 물질이 비핵 최종 사용 형태에 있게 되면 이에 대한 정보를 
                    제공할 필요가 없음이 이해된다.
                </p>

                <h3>신고 자료 준비 지침</h3>
                <p class="guideline-intro">
                    다음 지침은 IAEA의 "안전조치 협정에 대한 모델 추가의정서 Article 2 및 3에 따른 
                    신고서 준비 및 제출을 위한 지침 및 양식"(2004년 5월)에서 Article 2.a.(vi)에 
                    대한 구체적 지침을 발췌한 것입니다. 추가 세부사항은 지침을 참조하십시오.
                </p>

                <p><strong>2.</strong> Part (a)에서는 우라늄이 10 메트릭톤을 초과하거나 토륨이 
                20 톤을 초과하는 각 장소에 대해 별도의 항목을 작성해야 합니다. 각각 1 톤 이상의 
                우라늄이 있는 다른 장소들의 우라늄 합계가 10 톤을 초과하거나, 각각 1 톤 이상의 
                토륨이 있는 다른 장소들의 토륨 합계가 20 톤을 초과하는 경우, 이러한 합계는 별도의 
                항목으로 보고되어야 하며, '장소' 열에 '.......... 1 톤을 초과하는 다른 장소들의 
                합계'를 입력합니다.</p>

                <p><strong>3.</strong> Part (a)에서 최초 신고서의 항목은 발효일 현재의 상황을 
                반영해야 합니다. 후속 연간 업데이트 신고서는 전년도 12월 31일 현재의 상황을 
                반영해야 합니다.</p>

                <p><strong>4.</strong> Part (b)에서는 특별히 비핵 목적을 위한 우라늄 10 톤 초과 
                또는 토륨 20 톤 초과의 각 수출에 대해 별도의 항목을 작성해야 합니다. 신고 기간 
                동안 각각 우라늄 10 톤 미만이지만 총 10 톤을 초과하는 다수의 수출이 동일한 
                국가로 이루어진 경우, 그러한 각 수출은 별도의 항목으로 보고되어야 합니다(예제의 
                항목 9-11 참조). 신고 기간 동안 각각 토륨 20 톤 미만이지만 총 20 톤을 초과하는 
                다수의 수출이 동일한 국가로 이루어진 경우, 그러한 각 수출은 별도의 항목으로 
                보고되어야 합니다.</p>

                <p><strong>5.</strong> Part (c)에서는 특별히 비핵 목적을 위한 우라늄 10 톤 초과 
                또는 토륨 20 톤 초과의 각 수입에 대해 별도의 항목을 작성해야 합니다. 신고 기간 
                동안 각각 우라늄 10 톤 미만이지만 총 10 톤을 초과하는 다수의 수입을 받은 경우, 
                그러한 각 수입은 별도의 항목으로 보고되어야 합니다(예제의 항목 12-13 참조). 신고 
                기간 동안 각각 토륨 20 톤 미만이지만 총 20 톤을 초과하는 다수의 수입을 받은 경우, 
                그러한 각 수입은 별도의 항목으로 보고되어야 합니다.</p>

                <p><strong>6.</strong> '장소' 열(Parts (a) 및 (c))에는 핵원료물질이 위치한 
                조직의 이름과 주소가 포함되어야 합니다. 이는 모 조직의 이름과 주소가 선택적으로 
                포함되더라도 필수적입니다. 주소는 기구가 이 장소와 당사국 신고의 다른 부분에서 
                명시된 다른 장소 간의 지리적 관계를 결정할 수 있을 만큼 상세하고 구체적이어야 
                하며, 접근이 필요한 경우 장소와 관련하여 모호하지 않은 접근 통보를 제공할 수 
                있어야 합니다. 장소에 대한 부정확성이나 모호성이 있는 경우, 기구가 지도에서 
                장소를 찾을 수 있도록 지리적 좌표가 필요합니다. 장소가 원자력 시설 또는 LOF의 
                부지에 있는 경우, 시설 또는 LOF 코드를 '장소' 항목에 포함해야 하며, 물질이 
                수용된 건물에 대한 Article 2.a.(iii) 신고서 및 항목 번호를 'Ref.' 열에 입력해야 
                합니다.</p>

                <p><strong>7.</strong> Part (b)에서 '목적지' 열에는 수출된 국가의 이름이 
                포함되어야 합니다. 중간 목적지 국가가 있는 경우 '중간 목적지' 열에 입력해야 
                합니다.</p>

                <p><strong>8.</strong> '화학 조성' 열의 항목에는 핵원료물질의 화학 조성이 
                포함되어야 합니다. 예: U3O8 또는 ThO2.</p>

                <p><strong>9.</strong> '수량' 열의 항목에는 원소 중량이 톤 단위로 포함되어야 
                합니다.</p>

                <p><strong>10.</strong> Part (a)에서 '의도된 사용' 아래의 '코드' 열 항목에는 
                핵(Article 18.a에 정의된 것과 관련된 활동을 포함하여 연구 및 개발)의 경우 코드 N 
                또는 비핵(기타 모든 활동)의 경우 코드 NN이 포함되어야 하며, '사용' 열의 항목은 
                특정 사용(의도된)이어야 합니다. 예: 농축을 위한 전환 또는 세라믹. 아직 사용이 
                식별되지 않은 핵원료물질의 재고(예: 전략적 비축 또는 수출을 위한 물질)는 의도된 
                사용이 아직 정의되지 않았음을 나타내는 ND 코드로 신고되어야 합니다.</p>

                <p><strong>11.</strong> Part (b)에서 수출이 이루어진 날짜를 '수출 날짜' 열에 
                입력해야 합니다.</p>

                <p><strong>12.</strong> Part (c)에서 물질을 수출한 국가를 '수출 국가' 열에 
                입력해야 합니다.</p>

                <p><strong>13.</strong> Part (c)에서 '사용(의도된)' 열의 항목에는 NN 코드 없이 
                특정 사용만 포함되어야 합니다. 추가의정서에 따라 비핵 사용을 위한 수입만 
                보고되기 때문입니다.</p>

                <p><strong>14.</strong> Part (c)에서 물질이 당사국에 도착한 날짜를 '수입 날짜' 
                열에 입력해야 합니다.</p>

                <p><strong>15.</strong> 물질이 비핵 최종 사용 형태에 있게 되면 이 신고서에 
                포함할 필요가 없습니다.</p>

                <div class="sources-box">
                    <strong>출처:</strong>
                    <ul>
                        <li>Model Additional Protocol (INFCIRC/540 (Corrected)), Article 2.a.(vi)</li>
                        <li>Guidelines and Format for Preparation and Submission of Declarations 
                            Pursuant to Articles 2 and 3 of the Model Protocol Additional to 
                            Safeguards Agreements (May 2004)</li>
                    </ul>
                </div>

                <p style="margin-top: 20px;"><strong>참고:</strong></p>
                <ul>
                    <li><a href="#tip-source-material-why" class="article-link">핵원료물질 - 왜 신고해야 합니까?</a></li>
                    <li><a href="#tip-source-material-quantities" class="article-link">핵원료물질 - 최소 신고 수량</a></li>
                    <li><a href="#tip-source-material-exports" class="article-link">핵원료물질 - 수출 및 수입</a></li>
                </ul>
            </div>
        `
    },
    'article-2a-vii': {
        title: 'Article 2.a.(vii) - 안전조치에서 면제된 핵물질',
        content: `
            <div class="article-content">
                <h3>Article 2 - 정보 제공</h3>
                <p><strong>a.</strong> 당사국은 기구에 다음 사항을 포함하는 신고서를 제공한다:</p>
                <p style="padding-left: 20px;">
                    <strong>(vii)</strong>
                </p>

                <p style="padding-left: 40px;">
                    <strong>(a)</strong> 안전조치협정 Article 37에 따라 안전조치에서 면제된 
                    핵물질의 수량, 사용 및 위치에 관한 정보;
                </p>

                <p style="padding-left: 40px;">
                    <strong>(b)</strong> 안전조치협정 Article 36(b)에 따라 안전조치에서 면제되었으나 
                    아직 비핵 최종 사용 형태가 아닌 핵물질로서 안전조치협정 Article 37에 명시된 
                    수량을 초과하는 수량으로 각 장소에서의 수량(추정치 형태일 수 있음) 및 사용에 
                    관한 정보. 이 정보의 제공은 상세한 핵물질 계량관리를 요구하지 않는다.
                </p>

                <h3>신고 자료 준비 지침</h3>
                <p class="guideline-intro">
                    다음 지침은 IAEA의 "안전조치 협정에 대한 모델 추가의정서 Article 2 및 3에 따른 
                    신고서 준비 및 제출을 위한 지침 및 양식"(2004년 5월)에서 Article 2.a.(vii)에 
                    대한 구체적 지침을 발췌한 것입니다. 추가 세부사항은 지침을 참조하십시오.
                </p>

                <p><strong>2.</strong> INFCIRC/153의 paragraph 37에 따라 안전조치에서 면제된 
                핵물질이 있는 각 장소 및 각 핵물질 유형에 대해 별도의 항목을 작성해야 합니다. 
                또한 INFCIRC/153의 paragraph 36(b)에 따라 안전조치에서 면제된 핵물질이 있는 각 
                장소에 대해서도 별도의 항목을 작성합니다. 단, (1) 물질이 아직 비핵 최종 사용 
                형태가 아니고 (2) 장소의 수량이 INFCIRC/153의 paragraph 37에 명시된 수량을 
                초과하는 경우에 한합니다.</p>

                <p><strong>3.</strong> '장소' 열에는 면제된 물질이 위치한 조직의 이름과 주소가 
                포함되어야 합니다. 이는 모 조직의 이름과 주소가 선택적으로 포함되더라도 
                필수적입니다. 주소는 기구가 이 장소와 당사국 신고의 다른 부분에서 명시된 다른 
                장소 간의 지리적 관계를 결정할 수 있을 만큼 상세하고 구체적이어야 하며, 접근이 
                필요한 경우 장소와 관련하여 모호하지 않은 접근 통보를 제공할 수 있어야 합니다. 
                장소에 대한 부정확성이나 모호성이 있는 경우, 기구가 지도에서 장소를 찾을 수 있도록 
                지리적 좌표가 필요합니다. 장소가 원자력 시설 또는 LOF의 부지에 있는 경우, 시설 
                또는 LOF 코드를 '장소' 열에 포함해야 하며, 물질이 수용된 건물에 대한 
                Article 2.a.(iii) 신고서 및 항목 번호를 'Ref.' 열에 입력해야 합니다.</p>

                <p><strong>4.</strong> '면제' 열의 항목에는 면제가 이루어진 관련 안전조치협정의 
                해당 조항 번호가 포함되어야 합니다. 예: 36(b) 또는 37.</p>

                <p><strong>5.</strong> '물질' 열의 항목은 원소를 식별해야 하며, 우라늄의 경우 
                천연 우라늄이 아닌 경우 적절하게 U-233 또는 U-235의 백분율을 식별해야 합니다. 
                '원소의 수량' 열의 항목은 천연 및 감손 우라늄과 토륨의 경우 킬로그램 단위의 
                원소 중량이어야 하고, 플루토늄, 우라늄-233 및 농축 우라늄의 경우 그램 단위여야 
                합니다(INFCIRC/153의 paragraph 101에 명시된 보고 단위). 각 물질 유형에 대해 
                별도의 항목을 작성해야 합니다.</p>

                <p><strong>6.</strong> '의도된 사용' 아래의 '코드' 열 항목에는 코드 NN(비핵의 경우) 
                또는 N(핵의 경우)이 포함되어야 하며, '사용' 열의 항목은 특정 사용 또는 의도된 
                사용이어야 합니다. 예: 감마 차폐 또는 조사 후 검사.</p>

                <p><strong>7.</strong> INFCIRC/153의 paragraph 36(b)에 따라 면제된 물질이 비핵 
                최종 사용 형태에 있게 되면 이 신고서에 포함할 필요가 없습니다.</p>

                <p><strong>8.</strong> INFCIRC/153의 paragraph 36(b)에 따라 면제된 핵물질의 신고에 
                대해서는 상세한 핵물질 계량관리가 필요하지 않습니다.</p>

                <div class="sources-box">
                    <strong>출처:</strong>
                    <ul>
                        <li>Model Additional Protocol (INFCIRC/540 (Corrected)), Article 2.a.(vii)</li>
                        <li>Guidelines and Format for Preparation and Submission of Declarations 
                            Pursuant to Articles 2 and 3 of the Model Protocol Additional to 
                            Safeguards Agreements (May 2004)</li>
                    </ul>
                </div>
            </div>
        `
    },
    'article-2a-viii': {
        title: 'Article 2.a.(viii) - 중준위 및 고준위 폐기물',
        content: `
            <div class="article-content">
                <h3>Article 2 - 정보 제공</h3>
                <p><strong>a.</strong> 당사국은 기구에 다음 사항을 포함하는 신고서를 제공한다:</p>
                <p style="padding-left: 20px;">
                    <strong>(viii)</strong> 안전조치협정 Article 11에 따라 안전조치가 종료된 
                    플루토늄, 고농축 우라늄 또는 우라늄-233을 포함하는 중준위 또는 고준위 폐기물의 
                    위치 또는 추가 처리에 관한 정보. 이 항의 목적상 '추가 처리'는 저장 또는 처분을 
                    위한 폐기물의 재포장 또는 원소의 분리를 수반하지 않는 추가 조정을 포함하지 
                    않는다.
                </p>

                <h3>신고 자료 준비 지침</h3>
                <p class="guideline-intro">
                    다음 지침은 IAEA의 "안전조치 협정에 대한 모델 추가의정서 Article 2 및 3에 따른 
                    신고서 준비 및 제출을 위한 지침 및 양식"(2004년 5월)에서 Article 2.a.(viii)에 
                    대한 구체적 지침을 발췌한 것입니다. 추가 세부사항은 지침을 참조하십시오.
                </p>

                <p><strong>2.</strong> Part (a)는 이전 역년 동안 발생한 Article 2.a.(viii)에 
                해당하는 폐기물의 위치 변경을 신고하는 연간 보고서입니다. 연도 중 각 위치 변경에 
                대해 별도의 항목이 필요합니다. Article 2.(a).(viii)의 문구는 기구가 현재 위치를 
                알고 있다고 가정합니다. 그렇지 않은 경우 기구가 당사국에 별도로 연락하여 상황을 
                수정합니다.</p>

                <p><strong>3.</strong> 이 신고서의 Part (b)는 폐기물의 추가 처리가 계획된 경우 
                사전 통지에만 사용됩니다. 처리 날짜 또는 처리 위치의 후속 변경 사항은 기구에 
                통지해야 합니다. Part (b)에서는 '저장 또는 처분을 위한 폐기물의 재포장 또는 
                원소의 분리를 수반하지 않는 추가 조정' 이외의 추가 처리의 각 캠페인에 대해 별도의 
                항목을 작성합니다.</p>

                <p><strong>4.</strong> '폐기물 유형'은 조정이 이루어지기 전의 폐기물 유형을 
                명시해야 하는 열입니다. 예: 피복재, 공급 청정화 슬러지, 고활성 액체 또는 중활성 
                액체.</p>

                <p><strong>5.</strong> '조정 형태'는 폐기물의 현재 조정 형태를 나타내는 데 사용할 
                수 있는 선택적 열입니다. 예: 유리, 세라믹, 시멘트 또는 역청.</p>

                <p><strong>6.</strong> '항목 수'는 단일 처리 캠페인에 포함될 항목 수 또는 동일한 
                원래('이전') 위치에서 동일한 새 위치로 연도 중 이동된 항목 수를 나타내는 데 사용할 
                수 있는 선택적 열입니다. 예: 유리 캐니스터 또는 시멘트 블록.</p>

                <p><strong>7.</strong> '수량'은 '항목 수' 항목의 항목들에 집합적으로 포함된 
                플루토늄, 고농축 우라늄 또는 우라늄-233(또는 넵투늄 및 아메리슘)의 총 그램 수를 
                포함하는 데 사용할 수 있는 선택적 열입니다. '수량' 열은 종료에 관한 재고 변경 
                보고서에 사용된 수량 데이터, 예: 항목당 평균 핵물질 수량을 기반으로 할 수 있으며 
                각 항목의 측정을 요구하지 않습니다.</p>

                <p><strong>8.</strong> Part (a)에서 '이전 위치' 열은 위치 변경 전 폐기물의 위치를 
                나타내야 하고 '새 위치' 열은 변경 후의 위치를 나타내야 합니다.</p>

                <p><strong>9.</strong> Part (b)에서 '위치' 열은 신고 시점의 폐기물 위치를 
                나타내야 하고 '처리 위치'는 계획된 처리가 이루어질 위치를 나타내야 합니다.</p>

                <p><strong>10.</strong> 위치 열에는 폐기물이 위치한(또는 위치했거나 처리될) 조직의 
                이름과 주소가 포함되어야 합니다. 주소는 기구가 이 위치와 당사국 신고의 다른 
                부분에서 명시된 다른 위치 간의 지리적 관계를 결정할 수 있을 만큼 상세하고 
                구체적이어야 하며, 접근이 필요한 경우 위치와 관련하여 모호하지 않은 접근 통보를 
                제공할 수 있어야 합니다. 위치에 대한 부정확성이나 모호성이 있는 경우, 기구가 
                지도에서 위치를 찾을 수 있도록 지리적 좌표가 필요합니다. 위치가 원자력 시설 또는 
                LOF의 부지에 있는 경우, 시설 또는 LOF 코드를 위치 열에 포함해야 하며, 물질을 
                수용하거나 처리하는 건물에 대한 Article 2.a.(iii) 신고서 및 항목 번호를 'Ref.' 
                열에 입력해야 합니다.</p>

                <p><strong>11.</strong> Part (b)에서 '처리 날짜' 열은 추가 처리 캠페인이 시작되고 
                종료될 것으로 예상되는 날짜를 나타내야 합니다.</p>

                <p><strong>12.</strong> Part (b)에서 '처리 목적' 열은 처리의 의도된 결과를 
                나타내야 합니다. 예: 플루토늄 회수 또는 지정된 핵분열 또는 활성화 생성물의 분리.</p>

                <div class="sources-box">
                    <strong>출처:</strong>
                    <ul>
                        <li>Model Additional Protocol (INFCIRC/540 (Corrected)), Article 2.a.(viii)</li>
                        <li>Guidelines and Format for Preparation and Submission of Declarations 
                            Pursuant to Articles 2 and 3 of the Model Protocol Additional to 
                            Safeguards Agreements (May 2004)</li>
                    </ul>
                </div>
            </div>
        `
    },
    'article-2a-ix': {
        title: 'Article 2.a.(ix) - 수출 및 수입',
        content: `
            <div class="article-content">
                <h3>Article 2 - 정보 제공</h3>
                <p><strong>a.</strong> 당사국은 기구에 다음 사항을 포함하는 신고서를 제공한다:</p>
                <p style="padding-left: 20px;">
                    <strong>(ix)</strong> 부록 II에 나열된 특정 장비 및 비핵 물질에 관한 다음 정보:
                </p>

                <p style="padding-left: 40px;">
                    <strong>(a)</strong> 당사국 밖으로의 그러한 장비 및 물질의 각 수출에 대해: 
                    식별, 수량, 수령 국가에서의 의도된 사용 위치 및 수출 날짜 또는 적절한 경우 
                    예상 수출 날짜;
                </p>

                <p style="padding-left: 40px;">
                    <strong>(b)</strong> 기구의 특정 요청이 있을 때, 수입 국가로서의 당사국이 
                    다른 국가가 기구에 제공한 정보, 즉 당사국 안으로의 그러한 장비 및 물질의 식별, 
                    수량, 당사국에서의 의도된 사용 위치 및 수입 날짜 또는 적절한 경우 예상 수입 
                    날짜에 관한 정보를 확인.
                </p>

                <h3>신고 자료 준비 지침</h3>
                <p class="guideline-intro">
                    다음 지침은 IAEA의 "안전조치 협정에 대한 모델 추가의정서 Article 2 및 3에 따른 
                    신고서 준비 및 제출을 위한 지침 및 양식"(2004년 5월)에서 Article 2.a.(ix)에 
                    대한 구체적 지침을 발췌한 것입니다. 추가 세부사항은 지침을 참조하십시오.
                </p>

                <p><strong>2.</strong> 제공된 양식은 발효 직후에 발생할 수 있는 부분 분기를 
                포함하여 각 분기별 수출에 대한 Article 2.a.(ix)(a) 신고서 제출에 사용되어야 
                합니다. 항목은 단일 목적지로 배송된 동일한 유형의 여러 품목을 포함할 수 있습니다. 
                분기 동안 Article 2.a.(ix)(a)에 해당하는 수출이 발생하지 않은 경우, 신고서는 
                헤더의 주석 섹션에 '신고할 사항 없음'이라는 항목과 함께 제출되어야 합니다.</p>

                <p><strong>3.</strong> '부록 II 항 번호' 열은 부록 II의 전체 항 번호를 나타내야 
                합니다. 예: 원심분리기 로터 튜브의 경우 5.1.1.(b). 모델 의정서의 Article 16.b는 
                부록 II의 수정을 규정합니다. 수정 제안은 기술 개발, 정보 분석 및 사용 경험 또는 
                다양한 장비 및 비핵 물질의 확산 민감성에 관한 관점의 추가 발전으로 인해 발생할 수 
                있습니다.</p>

                <p><strong>4.</strong> '특정 항목의 식별' 열에는 적절하게 항목 치수, 용량(부피), 
                처리량, 구조 재료, 식별 또는 일련 번호, 비핵 물질의 주요 사양, 제조업체의 이름 및 
                주소, 그리고 항목을 식별하는 데 도움이 되는 기타 정보가 포함되어야 합니다.</p>

                <p><strong>5.</strong> '수량' 열에는 장비의 경우 선적의 항목 수를 나타내야 합니다. 
                비핵 물질 수출의 경우 항목은 적절하게 킬로그램 또는 톤 단위의 물질 중량이어야 
                합니다.</p>

                <p><strong>6.</strong> '의도된 사용 위치' 열은 항목이 사용될 수령 국가의 회사 
                또는 조직의 이름과 주소를 나타내야 합니다.</p>

                <p><strong>7.</strong> 수출의 경우 '수출 날짜'는 수출이 실제로 발생한 날짜 또는 
                수출이 이루어진 것으로 믿어지는 날짜를 나타내야 합니다. 날짜 범위가 아닌 단일 
                날짜를 이 열에 입력해야 합니다. 수출이 단일 날짜로 특징지어질 수 없는 경우, 
                주석 열에 설명을 제공해야 합니다.</p>

                <p><strong>8.</strong> 수입의 경우, 기구가 다른 국가로부터의 특정 수출 수령을 
                수입 국가에 확인 요청하는 경우, 기구는 수출 국가의 이름과 '특정 항목의 식별,' 
                '수량' 및 '의도된 사용 위치'에 대한 수출자의 세부사항을 제공하여 수입 국가에 
                요청을 보내고 정보와 실제 수입 날짜의 확인을 요청합니다. 그러한 요청에 대한 
                응답은 Article 2.a.(ix) 양식을 따르는 별도의 신고서여야 합니다('신고 기간' 제외). 
                'Ref.' 열의 항목에는 수출 국가의 이름과 수출 국가의 신고서 참조가 포함되어야 
                합니다. '수입 날짜' 열의 항목은 항목이 수령된 날짜를 나타내야 합니다. 항목이 
                수령되지 않은 경우, '수입 날짜' 열에 '수령되지 않음'이라는 항목으로 이를 
                명시해야 합니다. 추가 정보는 첨부 메모에 제공될 수 있습니다. 보고된 수출 확인에 
                대한 기구 요청에 대한 국가의 응답은 보완적 접근 요청을 지원할 수 있을 만큼 
                충분히 구체적이어야 합니다.</p>

                <div class="sources-box">
                    <strong>출처:</strong>
                    <ul>
                        <li>Model Additional Protocol (INFCIRC/540 (Corrected)), Article 2.a.(ix)</li>
                        <li>Guidelines and Format for Preparation and Submission of Declarations 
                            Pursuant to Articles 2 and 3 of the Model Protocol Additional to 
                            Safeguards Agreements (May 2004)</li>
                    </ul>
                </div>
            </div>
        `
    },
    'article-2a-x': {
        title: 'Article 2.a.(x) - 10개년 계획',
        content: `
            <div class="article-content">
                <h3>Article 2 - 정보 제공</h3>
                <p><strong>a.</strong> 당사국은 기구에 다음 사항을 포함하는 신고서를 제공한다:</p>
                <p style="padding-left: 20px;">
                    <strong>(x)</strong> 당사국의 적절한 당국이 승인한, 핵연료 주기 개발과 관련된 
                    (계획된 핵연료 주기 관련 연구 개발 활동 포함) 향후 10년간의 일반 계획
                </p>

                <h3>신고 자료 준비 지침</h3>
                <p class="guideline-intro">
                    다음 지침은 IAEA의 "안전조치 협정에 대한 모델 추가의정서 Article 2 및 3에 따른 
                    신고서 준비 및 제출을 위한 지침 및 양식"(2004년 5월)에서 Article 2.a.(x)에 
                    대한 구체적 지침을 발췌한 것입니다. 추가 세부사항은 지침을 참조하십시오.
                </p>

                <p><strong>2.</strong> 제공된 양식은 Article 2.a.(x) 최초 및 연간 업데이트 
                신고서 제출에 사용되어야 합니다. 후속 연간 업데이트 신고서에는 새로운 정보 또는 
                이전에 신고된 정보의 변경 사항만 포함되어야 합니다. 보고할 새로운 정보나 변경 
                사항이 없는 경우 업데이트 신고서는 헤더의 오른쪽 하단 빈 공간에 '변경 없음'이라는 
                항목만 있는 헤더로만 구성될 수 있습니다.</p>

                <p><strong>3.</strong> '연료 주기 단계' 열은 Article 18.a에서 식별된 단계 중 
                하나를 나타내야 합니다. 예: 원자로 또는 연료 주기의 다른 부분. 예: 핵원료물질 
                회수.</p>

                <p><strong>4.</strong> '핵연료 주기 개발을 위한 일반 계획' 열에는 의도된 결과, 
                목표 완료 날짜 또는 개발의 전체 일정 및 관련 위치를 포함한 개발 계획에 대한 
                간략한 설명이 포함되어야 합니다. 정보는 기구가 개발이 당사국의 신고된 프로그램에 
                어떻게 적합한지와 그 프로그램이 취할 수 있는 방향을 이해할 수 있을 만큼 충분해야 
                합니다. 새로운 원자력 시설로 이어지는 개발의 경우, 개발이 설계 정보의 조기 제공에 
                명시된 보고 요구사항에 도달한 시점에서 후속 Article 2.a.(x) 신고서에 포함되어서는 
                안 되며 적절한 신고서 항목의 업데이트가 이를 반영해야 합니다. 마찬가지로, 다른 
                개발 계획이 실행 단계에 도달하여 의정서의 다른 조항에 따라 보고 가능하게 되면, 
                Article 2.a.(x)에 따른 해당 항목은 이를 나타내야 하며 후속 Article 2.a.(x) 
                신고서에 포함되어서는 안 됩니다.</p>

                <p><strong>5.</strong> '핵연료 주기 관련 연구 개발 활동을 위한 일반 계획' 열에는 
                각 R&D 계획에 대한 일반적 설명, 전체 목표, 목표 날짜 또는 R&D의 전체 일정 및 
                관련 위치가 포함되어야 합니다. 정보는 기구가 R&D가 당사국의 신고된 프로그램에 
                어디서 어떻게 적합한지와 그 프로그램이 취할 수 있는 방향을 이해할 수 있을 만큼 
                충분해야 합니다. 계획된 R&D 활동이 당사국의 현재 원자력 프로그램 또는 계획된 
                연료 주기 개발의 일부와 관련이 없는 경우(예: 다른 국가와의 협력 협정과 관련된 
                활동), 설명이 포함되어야 합니다.</p>

                <p><strong>6.</strong> 신고서에는 적절한 당국이 승인한 향후 10년간의 모든 개발 및 
                활동이 포함되어야 합니다.</p>

                <div class="sources-box">
                    <strong>출처:</strong>
                    <ul>
                        <li>Model Additional Protocol (INFCIRC/540 (Corrected)), Article 2.a.(x)</li>
                        <li>Guidelines and Format for Preparation and Submission of Declarations 
                            Pursuant to Articles 2 and 3 of the Model Protocol Additional to 
                            Safeguards Agreements (May 2004)</li>
                    </ul>
                </div>
            </div>
        `
    },
    'article-2b-i': {
        title: 'Article 2.b.(i) - 핵연료주기 관련 연구개발',
        content: `
            <div class="article-content">
                <h3>Article 2 - 정보 제공</h3>
                <p><strong>b.</strong> 당사국은 기구에 다음 정보를 제공하기 위해 모든 합리적 노력을 
                기울인다:</p>
                <p style="padding-left: 20px;">
                    <strong>(i)</strong> 당사국 내 어디에서나 수행되지만 당사국이 자금을 지원하거나, 
                    특별히 허가하거나, 통제하거나, 또는 당사국을 대신하여 수행되지 않는, 농축, 
                    사용후핵연료 재처리 또는 플루토늄, 고농축 우라늄 또는 우라늄-233을 포함하는 
                    중준위 또는 고준위 폐기물의 처리와 구체적으로 관련된, 핵물질이 관여하지 않는 
                    핵연료 주기 관련 연구 개발 활동의 일반적 설명 및 위치를 명시하는 정보. 
                    이 항의 목적상 중준위 또는 고준위 폐기물의 '처리'는 저장 또는 처분을 위한 
                    폐기물의 재포장 또는 원소의 분리를 수반하지 않는 조정을 포함하지 않는다.
                </p>

                <h3>신고 자료 준비 지침</h3>
                <p class="guideline-intro">
                    다음 지침은 IAEA의 "안전조치 협정에 대한 모델 추가의정서 Article 2 및 3에 따른 
                    신고서 준비 및 제출을 위한 지침 및 양식"(2004년 5월)에서 Article 2.b.(i)에 
                    대한 구체적 지침을 발췌한 것입니다. 추가 세부사항은 지침을 참조하십시오.
                </p>

                <p><strong>2.</strong> 각 항목에 대해 '연료 주기 단계' 열은 세 가지 관련 R&D 
                영역 중 하나를 나타내야 합니다(즉, 적절하게 농축, 재처리 또는 폐기물 처리). 
                단일 R&D 프로젝트가 하나 이상의 위치에서 활동을 포함하는 경우, 각 위치에서의 
                활동은 별도의 항목에 반영되어야 합니다.</p>

                <p><strong>3.</strong> 모델 의정서의 Article 18.a에 규정된 바와 같이, 보고되어야 
                하는 R&D 활동은 세 가지 연료 주기 영역 중 어느 하나의 공정 또는 시스템 개발 
                측면과 구체적으로 관련된 것으로 제한됩니다. Article 2.a.(i)에 대해 제공된 
                다양한 명확화 및 설명이 여기에도 적용됩니다. 공정 개발과 관련된 응용 연구는 
                의도된 최종 사용이 핵 응용인 경우 보고됩니다(예: 임계 제어와 관련된 설계 기능 및 
                UF6에 내성이 있는 재료로 제조된 구성요소는 의도된 최종 사용이 핵 응용인 경우의 
                예입니다).</p>

                <p><strong>4.</strong> 폐기물 처리에 대한 보고는 플루토늄, 고농축 우라늄 또는 
                우라늄-233을 포함하는 중준위 또는 고준위 폐기물로 추가로 제한됩니다. 원소의 
                분리를 수반하지 않는 재포장 또는 조정에 관한 R&D는 보고가 필요하지 않습니다.</p>

                <p><strong>5.</strong> 이론적 및 기초 과학 연구는 보고되지 않으며, 산업용 
                방사성 동위원소 응용; 의료, 수문학 또는 농업 응용; 건강 또는 환경 영향; 또는 
                개선된 유지보수에 관한 R&D도 보고되지 않습니다. 따라서 예를 들어, 중준위 
                폐기물의 역청화에 관한 R&D, 비핵 물질의 중성자 활성화 측정에 관한 R&D 또는 
                원자로를 위한 보건 물리 절차 개발에 관한 R&D는 보고할 필요가 없습니다. 
                Article 2.a.(i)에 대해 제공된 설명이 여기에 관련됩니다.</p>

                <p><strong>6.</strong> '장소' 열에는 R&D가 수행되는 조직의 이름과 주소가 
                포함되어야 합니다. 이는 모 조직의 이름과 주소가 선택적으로 포함되더라도 
                필수적입니다. 주소는 기구가 이 장소와 당사국 신고의 다른 부분에서 명시된 다른 
                장소 간의 지리적 관계를 결정할 수 있을 만큼 상세하고 구체적이어야 하며, 접근이 
                필요한 경우 장소와 관련하여 모호하지 않은 접근 통보를 제공할 수 있어야 합니다. 
                장소에 대한 부정확성이나 모호성이 있는 경우, 기구가 지도에서 활동을 찾을 수 
                있도록 지리적 좌표가 필요합니다. 활동이 원자력 시설 또는 LOF의 부지에 위치한 
                경우, 시설 또는 LOF 코드를 '장소' 열에 포함해야 하며, 활동이 수용된 건물에 대한 
                Article 2.a.(iii) 신고서 및 항목 번호를 'Ref.' 열에 입력해야 합니다. R&D가 
                여러 장소(아마도 여러 국가에서도)에서 수행되거나 여러 조직에 의해 수행되는 경우, 
                신고서에는 각 조직과 활동이 이루어지는 장소에 대한 별도의 항목을 포함해야 
                합니다.</p>

                <p><strong>7.</strong> Article 2.b.(i)에 따른 신고서 업데이트는 일반적으로 
                일정 기간 동안의 활동을 다루는 현황 보고서가 될 것입니다(예: 연도 중에 수행된 
                활동을 다루는 연말 활동 현황). 해당 연도 중에 중단되었을 수 있는 이전에 신고된 
                R&D는 기간 말 현황이 프로젝트가 종료되었더라도 마지막으로 한 번 더 보고되어야 
                합니다.</p>

                <p><strong>8.</strong> 각 R&D 활동의 '일반적 설명'에는 다음이 포함되어야 
                합니다:</p>

                <p style="padding-left: 20px;">
                    <strong>a.</strong> R&D 활동의 제목;<br>
                    <strong>b.</strong> 향후 활동 참조 시 모호함을 피하기 위한 활동의 프로젝트 
                    번호 또는 기타 고유 식별자 및 R&D를 수행하는 조직과 다른 경우 작업을 후원하는 
                    민간 조직의 이름과 주소;<br>
                    <strong>c.</strong> 수행 중인 작업에 대한 간략한 설명;<br>
                    <strong>d.</strong> 특정 R&D 활동의 목표 및 신고 시점에 그러한 목표가 
                    달성된 정도(예: 목표를 향한 작업이 막 시작되었는지, 진행 중인지, 목표가 
                    달성되었는지);<br>
                    <strong>e.</strong> 목표에서 명확하지 않은 경우 R&D 결과의 의도된 응용; 
                    그리고<br>
                    <strong>f.</strong> 해당하는 경우, R&D 활동에 협력하고 있는 다른 국가 내 
                    조직 및 위치의 식별.
                </p>

                <p><strong>9.</strong> 또한 각 R&D 활동의 '일반적 설명'에 관리된 접근이 적용될 
                수 있는 부지 또는 기타 위치의 장소가 있는 경우(Article 7.b) 이를 포함하면 
                기구에 도움이 될 것입니다.</p>

                <div class="sources-box">
                    <strong>출처:</strong>
                    <ul>
                        <li>Model Additional Protocol (INFCIRC/540 (Corrected)), Article 2.b.(i)</li>
                        <li>Guidelines and Format for Preparation and Submission of Declarations 
                            Pursuant to Articles 2 and 3 of the Model Protocol Additional to 
                            Safeguards Agreements (May 2004)</li>
                    </ul>
                </div>
            </div>
        `
    },
    'article-2b-ii': {
        title: 'Article 2.b.(ii) - 부지 외 장소에서의 활동',
        content: `
            <div class="article-content">
                <h3>Article 2 - 정보 제공</h3>
                <p><strong>b.</strong> 당사국은 기구에 다음 정보를 제공하기 위해 모든 합리적 노력을 
                기울인다:</p>
                <p style="padding-left: 20px;">
                    <strong>(ii)</strong> 기구가 해당 부지의 활동과 기능적으로 관련이 있을 수 
                    있다고 판단하는 부지 외부에서 기구가 식별한 장소에서 그러한 활동을 수행하는 
                    사람 또는 기관의 활동 및 신원에 대한 일반적 설명. 이 정보의 제공은 기구의 
                    구체적 요청을 조건으로 한다. 이는 기구와 협의하여 적시에 제공되어야 한다.
                </p>

                <h3>신고 자료 준비 지침</h3>
                <p class="guideline-intro">
                    다음 지침은 IAEA의 "안전조치 협정에 대한 모델 추가의정서 Article 2 및 3에 따른 
                    신고서 준비 및 제출을 위한 지침 및 양식"(2004년 5월)에서 Article 2.b.(ii)에 
                    대한 구체적 지침을 발췌한 것입니다. 추가 세부사항은 지침을 참조하십시오.
                </p>

                <p><strong>2.</strong> 헤더의 '기구 요청' 공간에는 신고서가 응답하는 기구 요청의 
                날짜와 참조 번호가 있어야 합니다. 각 기구 요청에 대한 응답으로 별도의 신고서를 
                작성해야 하지만, 요청과 당사국의 응답은 하나 이상의 장소를 포함할 수 있습니다.</p>

                <p><strong>3.</strong> '장소' 열은 기구의 요청에서 식별된 장소를 나타내야 
                합니다.</p>

                <p><strong>4.</strong> 문제의 장소에서 각 개별 활동에 대해 별도의 항목을 작성해야 
                합니다. 각 활동의 '일반적 설명'에는 활동의 물리적 특징에 대한 간략한 설명(예: 
                건물의 유형 및 대략적 크기) 및 활동에 대한 간략한 설명(예: 중장비 저장 또는 
                공작 기계 제조)이 포함되어야 합니다. 활동의 위치가 설명에서 명확하지 않은 경우, 
                개략적 지도를 제공해야 합니다. 또한 '일반적 설명'에 관리된 접근이 적용될 수 있는 
                정도가 있는 경우(Article 7.b) 이를 포함하면 기구에 도움이 될 것입니다.</p>

                <p><strong>5.</strong> '수행 주체' 열은 활동을 수행하는 기관 또는 조직의 이름을 
                나타내야 하며, 그것이 민간 기관인지 아니면 정부 소유, 운영 또는 통제되는지 
                표시해야 합니다.</p>

                <div class="sources-box">
                    <strong>출처:</strong>
                    <ul>
                        <li>Model Additional Protocol (INFCIRC/540 (Corrected)), Article 2.b.(ii)</li>
                        <li>Guidelines and Format for Preparation and Submission of Declarations 
                            Pursuant to Articles 2 and 3 of the Model Protocol Additional to 
                            Safeguards Agreements (May 2004)</li>
                    </ul>
                </div>
            </div>
        `
    },
    
    // Reference Documents
    // 참고 문헌 - PDF 링크 포함
    // 참고 문헌 - PDF 직접 표시
    'ref-format-guidelines': {
        title: 'IAEA Format Guidelines (May 2004)',
        content: `
            <div class="pdf-direct-viewer">
                <div class="pdf-header-info">
                    <p class="pdf-description">
                        <strong>IAEA Guidelines for Declarations under the AP</strong><br>
                        추가의정서에 따른 신고 형식 및 가이드라인 (2004년 5월)
                    </p>
                    <a href="pdfs/IAEAGuidelines2004.pdf" download class="btn-pdf-download">
                        📥 다운로드
                    </a>
                </div>
                <div class="pdf-frame-container">
                    <iframe src="pdfs/IAEAGuidelines2004.pdf" class="pdf-frame"></iframe>
                </div>
            </div>
        `
    },
    'ref-model-ap': {
        title: 'Model Additional Protocol (INFCIRC/540)',
        content: `
            <div class="pdf-direct-viewer">
                <div class="pdf-header-info">
                    <p class="pdf-description">
                        <strong>Model Protocol Additional to Safeguards Agreements</strong><br>
                        안전조치협정에 대한 모델 추가의정서 전문 (INFCIRC/540 Corrected)
                    </p>
                    <a href="pdfs/Infcirc540c-ModelAP.pdf" download class="btn-pdf-download">
                        📥 다운로드
                    </a>
                </div>
                <div class="pdf-frame-container">
                    <iframe src="pdfs/Infcirc540c-ModelAP.pdf" class="pdf-frame"></iframe>
                </div>
            </div>
        `
    },
    'ref-npt': {
        title: 'Non-Proliferation Treaty (INFCIRC/140)',
        content: `
            <div class="pdf-direct-viewer">
                <div class="pdf-header-info">
                    <p class="pdf-description">
                        <strong>Treaty on the Non-Proliferation of Nuclear Weapons</strong><br>
                        핵확산금지조약 (NPT) 전문 (INFCIRC/140)
                    </p>
                    <a href="pdfs/infcirc140-NPT.pdf" download class="btn-pdf-download">
                        📥 다운로드
                    </a>
                </div>
                <div class="pdf-frame-container">
                    <iframe src="pdfs/infcirc140-NPT.pdf" class="pdf-frame"></iframe>
                </div>
            </div>
        `
    },
    'ref-infcirc-153': {
        title: 'INFCIRC/153',
        content: `
            <div class="pdf-direct-viewer">
                <div class="pdf-header-info">
                    <p class="pdf-description">
                        <strong>Structure and Content of Comprehensive Safeguards Agreements</strong><br>
                        포괄적 안전조치협정의 구조 및 내용 (INFCIRC/153 Corrected)
                    </p>
                    <a href="pdfs/infcirc153.pdf" download class="btn-pdf-download">
                        📥 다운로드
                    </a>
                </div>
                <div class="pdf-frame-container">
                    <iframe src="pdfs/infcirc153.pdf" class="pdf-frame"></iframe>
                </div>
            </div>
        `
    },
    
    // Tips and Explanations
    'tip-rnd-nuclear-material': {
        title: '핵물질을 포함하는 R&D 활동 - 무엇을 신고해야 합니까?',
        content: `
            <div class="tip-box">
                <span class="tip-icon">💡</span>
                <div class="tip-title">R&D 활동과 핵물질 - 무엇을 신고해야 합니까?</div>
                <div class="tip-content">
                    <p>
                        <a href="#glossary-nuclear-fuel-cycle" class="article-link">핵연료 주기</a> 관련 
                        <a href="#glossary-rnd-activities" class="article-link">연구 개발(R&D) 활동</a>은 
                        추가의정서 Article 2.a.(i) 또는 Article 2.b.(i)에 따라 
                        <strong>핵물질을 포함하지 않는 경우에만</strong> 신고 대상입니다. 
                        이는 핵물질을 포함하는 활동은 이미 국가의 
                        <a href="#glossary-safeguards-agreement" class="article-link">포괄적 안전조치협정</a>에 
                        따라 신고가 요구되기 때문입니다.
                    </p>
                    <p>
                        <strong>참고</strong> - 비핵 물질을 연구하거나 개발하기 위해 
                        <a href="#glossary-reactor" class="article-link">원자로</a>를 사용하는 것은 
                        R&D에 핵물질이 관여하는 것으로 간주되지 않습니다. 따라서 핵연료 주기의 
                        어떤 단계를 개발하기 위해 핵물질이 아닌 다른 물질의 특성을 시험하는 
                        R&D 활동은, 해당 물질이 핵물질을 포함한 원자로에서 조사의 일부로 
                        조사되더라도 신고 대상입니다.
                    </p>
                    <p>
                        핵물질을 도입하지 않고도 고도의 수준으로 개발될 수 있는 핵 공정 및 
                        관련 공정 장비들이 있습니다. 예를 들어 U-235 동위원소로 우라늄을 
                        <a href="#glossary-enrichment" class="article-link">농축</a>하는 데 사용되는 
                        원심분리기나, <a href="#glossary-reprocessing" class="article-link">플루토늄 분리</a>에 
                        사용되는 펄스 컬럼 및 원심 접촉기의 개발이 이에 해당합니다.
                    </p>
                    <p>
                        추가의정서 Article 2.a.(i)에 따라 제공되는 정보와 포괄적 안전조치협정에 
                        따라 제공되는 핵물질을 포함하는 연료 주기 R&D 정보를 함께 고려하면, 
                        IAEA는 국가의 연료 주기 미래 개발과 관련된 R&D 활동에 대해 
                        실질적으로 가능한 한 완전한 그림을 얻을 수 있습니다.
                    </p>
                    <p>
                        이러한 종합 정보는 국가의 핵 프로그램의 투명성을 높이고, 
                        국가의 핵 프로그램과 핵 관련 활동 간의 전반적인 일관성을 
                        확인하기 위한 근거를 개선합니다.
                    </p>
                </div>
            </div>
        `
    },
    'tip-rnd-state-control': {
        title: '국가 통제 하의 R&D 활동',
        content: `
            <div class="tip-box">
                <span class="tip-icon">💡</span>
                <div class="tip-title">국가에 의해 자금 지원, 특별히 승인, 통제되거나 국가를 대신하여 수행되는 R&D 활동</div>
                <div class="tip-content">
                    <p>
                        "국가에 의해 자금 지원을 받거나, 특별히 승인되거나, 통제되거나, 
                        국가를 대신하여 수행되는"이라는 표현은 국가가 자신의 이익을 
                        추구하거나 다른 주체(국가 내부 또는 외부의 다른 국가나 다른 국가의 
                        민간 기업 등)를 대신하여 관여하는 
                        <a href="#glossary-nuclear-fuel-cycle" class="article-link">핵연료 주기</a> 관련 
                        R&D를 포괄하기 위한 것입니다.
                    </p>
                    <p>
                        국가 관여의 예로는 소유권, 자금 지원 또는 행정적 통제, 
                        또는 허가 책임 등이 있습니다.
                    </p>
                </div>
            </div>
        `
    },
    'tip-source-material-why': {
        title: '핵원료물질 - 왜 신고해야 합니까?',
        content: `
            <div class="tip-box">
                <span class="tip-icon">💡</span>
                <div class="tip-title">핵원료물질 정보 수집의 목적은 무엇입니까?</div>
                <div class="tip-content">
                    <p>
                        Article 2.a.(vi)의 목적은, 
                        <a href="#glossary-additional-protocol" class="article-link">추가의정서</a>에 
                        따라 제공되는 다른 정보와 함께, 
                        <a href="#glossary-safeguards-agreement" class="article-link">안전조치협정</a>의 
                        일부로 이미 제공된 핵물질 계량 보고서의 정보를 보완하고, 
                        이를 통해 <a href="#glossary-iaea" class="article-link">IAEA</a>에게 
                        실제 또는 잠재적인 핵 활동과 관련된 국가 내 모든 
                        <a href="#glossary-nuclear-material" class="article-link">핵물질</a>에 대해 
                        실질적으로 가능한 한 완전한 그림을 제공하는 것입니다.
                    </p>
                    <p>
                        이 정보는 국가의 신고된 핵 프로그램과 신고된 핵물질 보유량 간의 
                        일관성을 확인하는 데 사용됩니다.
                    </p>
                </div>
            </div>
        `
    },
    'tip-source-material-quantities': {
        title: '핵원료물질 - 최소 신고 수량',
        content: `
            <div class="tip-box">
                <span class="tip-icon">💡</span>
                <div class="tip-title">핵원료물질 신고를 위한 최소 수량 기준</div>
                <div class="tip-content">
                    <p>
                        AP Article 2.a.(vi)는 
                        <a href="#glossary-source-material" class="article-link">핵원료물질</a>의 
                        재고, 수입 또는 수출을 신고하기 위한 최소 기준 수량을 명시하고 있습니다. 
                        이러한 기준은 단일 장소와 관련된 양뿐만 아니라 국가 전체와 관련된 
                        총량을 기준으로 합니다.
                    </p>
                    <p>
                        Article 2.a.(vi).(a)는 10 <a href="#glossary-metric-ton" class="article-link">메트릭톤</a> 
                        이상의 우라늄 또는 20 메트릭톤 이상의 토륨을 보유한 각 장소에 대한 
                        개별 보고를 요구하는 것 외에도, 개별적으로 1 메트릭톤 이상 10 메트릭톤 
                        미만의 우라늄 또는 20 메트릭톤 미만의 토륨을 보유한 장소들에 대한 
                        국가 총계 재고 보고를 요구합니다. 이러한 장소들의 총계를 결정하고 
                        따라서 신고 대상인지 판단하기 위해, 국가는 먼저 1 메트릭톤 이상의 
                        핵원료물질을 보유한 각 개별 장소로부터 관련 데이터를 수집해야 합니다.
                    </p>
                    <p>
                        Article 2.a.(vi)의 (b) 및 (c) 부분은 대량 수출 및 수입뿐만 아니라 
                        특정 총계를 초과하는 경우 소량 선적도 보고하도록 요구합니다. 
                        AP Declaration Helper는 개별 장소의 보고 요건을 결정할 때 
                        최소 기준을 고려하지 않습니다. 왜냐하면 국가 총계 기준이 초과되었는지 
                        판단할 때 소량 선적도 고려되어야 하기 때문입니다. 이러한 총계는 
                        개별 활동 및 장소의 신고 요건을 결정하는 데 도움이 될 수 있습니다.
                    </p>
                </div>
            </div>
        `
    },
    'tip-source-material-exports': {
        title: '핵원료물질 - 수출 및 수입',
        content: `
            <div class="tip-box">
                <span class="tip-icon">💡</span>
                <div class="tip-title">핵원료물질 수출 및 수입 정보 수집의 목적은 무엇입니까?</div>
                <div class="tip-content">
                    <p>
                        <a href="#glossary-additional-protocol" class="article-link">추가의정서</a> 
                        Article 2.a.(vi)는 
                        <a href="#glossary-non-nuclear-purposes" class="article-link">비핵 목적</a>을 위한 
                        <a href="#glossary-nuclear-material" class="article-link">핵물질</a>의 
                        특정 수출 및 수입에 대한 보고를 요구합니다.
                    </p>
                    <p>
                        이 정보는 
                        <a href="#glossary-safeguards-agreement" class="article-link">안전조치협정</a>에 
                        따라 보고되는 비핵 목적 이외의 수출 및 수입 정보와 함께, 
                        <a href="#glossary-iaea" class="article-link">IAEA</a>에게 국가의 
                        핵물질 국제 이전에 대해 실질적으로 가능한 한 완전한 그림을 제공합니다.
                    </p>
                    <p>
                        이는 이 물질의 수출 및 수입이 국가의 신고된 보유량 및 
                        다른 국가들이 신고한 수출입과 일치하는지 확인하는 데 사용됩니다.
                    </p>
                </div>
            </div>
        `
    }
};

// 서브메뉴 토글
function toggleSubmenu(element) {
    const submenu = element.nextElementSibling;
    const isExpanded = submenu.classList.contains('expanded');
    
    if (isExpanded) {
        submenu.classList.remove('expanded');
        element.classList.add('collapsed');
    } else {
        submenu.classList.add('expanded');
        element.classList.remove('collapsed');
    }
}

// 컨텐츠 표시
function showContent(contentId) {
    const welcomeContent = document.getElementById('welcome-content');
    const dynamicContent = document.getElementById('dynamic-content');
    
    // 초기 화면 숨기기
    welcomeContent.style.display = 'none';
    dynamicContent.style.display = 'block';
    
    // 컨텐츠 가져오기
    const content = helpContentData[contentId];
    
    if (content) {
        dynamicContent.innerHTML = `
            <h1>${content.title}</h1>
            ${content.content}
        `;
    } else {
        dynamicContent.innerHTML = `
            <div class="empty-content">
                <div class="empty-content-icon">📝</div>
                <div class="empty-content-text">컨텐츠 준비 중입니다.</div>
                <p style="margin-top: 10px; color: #999;">이 항목의 내용은 추후 업데이트될 예정입니다.</p>
            </div>
        `;
    }
    
    // 사이드바 활성화 상태 업데이트
    updateSidebarActiveState(contentId);
    
    // 페이지 상단으로 스크롤
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 사이드바 활성화 상태 업데이트
function updateSidebarActiveState(contentId) {
    // 모든 링크의 active 클래스 제거
    document.querySelectorAll('.help-submenu a').forEach(link => {
        link.classList.remove('active');
    });
    
    // 현재 선택된 링크에 active 클래스 추가
    const activeLink = document.querySelector(`a[href="#${contentId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
        
        // 해당 서브메뉴가 열려있지 않으면 열기
        const submenu = activeLink.closest('.help-submenu');
        if (submenu && !submenu.classList.contains('expanded')) {
            const title = submenu.previousElementSibling;
            toggleSubmenu(title);
        }
    }
}

// 검색 기능
function searchHelp() {
    const searchInput = document.getElementById('helpSearch');
    const searchTerm = searchInput.value.toLowerCase();
    
    if (searchTerm.length === 0) {
        // 검색어가 없으면 모든 항목 표시
        document.querySelectorAll('.help-submenu li').forEach(item => {
            item.style.display = 'block';
        });
        return;
    }
    
    // 검색 수행
    document.querySelectorAll('.help-submenu li').forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            item.style.display = 'block';
            
            // 해당 항목의 서브메뉴 자동 확장
            const submenu = item.closest('.help-submenu');
            if (submenu && !submenu.classList.contains('expanded')) {
                const title = submenu.previousElementSibling;
                submenu.classList.add('expanded');
                title.classList.remove('collapsed');
            }
        } else {
            item.style.display = 'none';
        }
    });
}

// 페이지 로드 시 URL 해시 확인
window.addEventListener('DOMContentLoaded', function() {
    const hash = window.location.hash.substring(1); // # 제거
    
    if (hash && helpContentData[hash]) {
        showContent(hash);
        
        // 팁 관련 컨텐츠면 "팁 및 설명" 메뉴 자동 펼치기
        if (hash.startsWith('tip-')) {
            const tipsTitle = document.getElementById('tips-section-title');
            const tipsSubmenu = document.getElementById('tips-submenu');
            if (tipsTitle && tipsSubmenu && !tipsSubmenu.classList.contains('expanded')) {
                tipsSubmenu.classList.add('expanded');
                tipsTitle.classList.remove('collapsed');
            }
        }
    } else {
        // 초기 화면 표시 - 모든 메뉴 닫힌 상태 유지
        // 아무것도 하지 않음 (collapsed가 기본값)
    }
});

// URL 해시 변경 감지
window.addEventListener('hashchange', function() {
    const hash = window.location.hash.substring(1);
    if (hash && helpContentData[hash]) {
        showContent(hash);
    }
});

console.log('Help page JavaScript loaded successfully!');

// 도움말 드롭다운 메뉴 토글
function toggleHelpMenu(event) {
    event.preventDefault();
    event.stopPropagation();
    
    const dropdown = document.getElementById('helpDropdown');
    const toggle = event.currentTarget;
    
    if (dropdown) {
        dropdown.classList.toggle('active');
        toggle.classList.toggle('active');
    }
}

// 문서 클릭 시 드롭다운 닫기
document.addEventListener('click', function(event) {
    const dropdown = document.getElementById('helpDropdown');
    const helpWrapper = document.querySelector('.help-menu-wrapper');
    
    if (dropdown && helpWrapper && !helpWrapper.contains(event.target)) {
        dropdown.classList.remove('active');
        const toggle = document.querySelector('.help-menu-toggle');
        if (toggle) toggle.classList.remove('active');
    }
});

// 진행 중 인터뷰 확인 (도움말 페이지용)
function checkInProgressInterview() {
    try {
        const tempData = localStorage.getItem('currentInterview');
        
        if (tempData) {
            const data = JSON.parse(tempData);
            
            // 답변이 하나라도 있으면 진행 중으로 판단
            if (data.answers && Object.keys(data.answers).length > 0) {
                const banner = document.getElementById('resumeBanner');
                if (banner) {
                    banner.classList.add('active');
                }
            }
        }
    } catch (error) {
        console.error('진행 중 인터뷰 확인 오류:', error);
    }
}

// 이어서 작성하기
function resumeInterview() {
    window.location.href = 'interview.html';
}

// 페이지 로드 시 배너 확인
window.addEventListener('DOMContentLoaded', function() {
    checkInProgressInterview();
});